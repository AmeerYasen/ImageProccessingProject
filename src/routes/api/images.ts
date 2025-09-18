import express from 'express';
import path from 'path';
import fs from 'fs';
import processImage, {
  validateDimensions,
  generateCacheFilename,
} from '../../utilities/imageProcessor';

const imagesRouter = express.Router();

/**
 * GET /api/images
 * Resizes images based on query parameters with caching
 * Query parameters:
 * - filename: Name of the image file (without extension)
 * - width: Target width in pixels
 * - height: Target height in pixels
 */
imagesRouter.get(
  '/',
  async (req: express.Request, res: express.Response): Promise<void> => {
    try {
      // 1. Extract and validate parameters
      const filename = req.query.filename as string;
      const widthStr = req.query.width as string;
      const heightStr = req.query.height as string;

      // Check if all required parameters are provided
      if (!filename || !widthStr || !heightStr) {
        res.status(400).json({
          error: 'Missing required parameters',
          message: 'Please provide filename, width, and height parameters',
          example: '/api/images?filename=fjord&width=200&height=200',
        });
        return;
      }

      // Parse dimensions
      const width = parseInt(widthStr, 10);
      const height = parseInt(heightStr, 10);

      // Validate dimensions
      if (!validateDimensions(width, height)) {
        res.status(400).json({
          error: 'Invalid dimensions',
          message:
            'Width and height must be positive numbers between 1 and 5000',
        });
        return;
      }

      // 2. Set up file paths
      const sourcePath = path.resolve(
        process.cwd(),
        'assets',
        'full',
        `${filename}.jpg`
      );
      const cacheFilename = generateCacheFilename(filename, width, height);
      const targetPath = path.resolve(
        process.cwd(),
        'assets',
        'thumb',
        cacheFilename
      );

      // 3. Check if source file exists
      if (!fs.existsSync(sourcePath)) {
        res.status(404).json({
          error: 'Source image not found',
          message: `Image '${filename}.jpg' does not exist in assets/full directory`,
        });
        return;
      }

      // 4. Check if cached version exists
      if (fs.existsSync(targetPath)) {
        // Serve cached image
        res.sendFile(targetPath);
        return;
      }

      // 5. Process image if cache miss
      try {
        await processImage(sourcePath, targetPath, width, height);
        res.sendFile(targetPath);
      } catch (processingError) {
        console.error('Image processing error:', processingError);
        res.status(500).json({
          error: 'Image processing failed',
          message: 'Unable to process the image. Please try again later.',
        });
      }
    } catch (error) {
      console.error('Unexpected error in image endpoint:', error);
      res.status(500).json({
        error: 'Internal server error',
        message: 'An unexpected error occurred.',
      });
    }
  }
);

/**
 * GET /api/images/health
 * Health check endpoint for the images service
 */
imagesRouter.get(
  '/health',
  (req: express.Request, res: express.Response): void => {
    res.status(200).json({
      status: 'OK',
      service: 'Image Processing API',
      timestamp: new Date().toISOString(),
    });
  }
);

export default imagesRouter;
