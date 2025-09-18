import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

/**
 * Processes an image by resizing it to the specified dimensions
 * @param source - Path to the source image file
 * @param target - Path where the processed image will be saved
 * @param width - Target width in pixels
 * @param height - Target height in pixels
 * @returns Promise that resolves when processing is complete
 * @throws Error if processing fails
 */
const processImage = async (
  source: string,
  target: string,
  width: number,
  height: number
): Promise<void> => {
  try {
    // Ensure target directory exists
    const targetDir = path.dirname(target);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Process the image
    await sharp(source)
      .resize(width, height, {
        fit: 'cover',
        position: 'center',
      })
      .jpeg({ quality: 80 })
      .toFile(target);
  } catch (error) {
    throw new Error(`Image processing failed: ${error}`);
  }
};

/**
 * Validates if the provided dimensions are valid
 * @param width - Width to validate
 * @param height - Height to validate
 * @returns boolean indicating if dimensions are valid
 */
const validateDimensions = (width: number, height: number): boolean => {
  return (
    !isNaN(width) &&
    !isNaN(height) &&
    width > 0 &&
    height > 0 &&
    width <= 5000 &&
    height <= 5000
  );
};

/**
 * Generates a cache filename based on original filename and dimensions
 * @param filename - Original filename without extension
 * @param width - Target width
 * @param height - Target height
 * @returns Cache filename
 */
const generateCacheFilename = (
  filename: string,
  width: number,
  height: number
): string => {
  return `${filename}-${width}x${height}.jpg`;
};

export { processImage, validateDimensions, generateCacheFilename };
export default processImage;
