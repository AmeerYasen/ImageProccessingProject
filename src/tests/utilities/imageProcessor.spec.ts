import processImage, {
  validateDimensions,
  generateCacheFilename,
} from '../../utilities/imageProcessor';
import fs from 'fs';
import path from 'path';

describe('Image Processing Utility', () => {
  const testImagePath = path.resolve(
    process.cwd(),
    'assets',
    'full',
    'fjord.jpg'
  );
  const testOutputPath = path.resolve(
    process.cwd(),
    'assets',
    'thumb',
    'test-fjord-100x100.jpg'
  );

  beforeEach(() => {
    // Clean up any existing test files
    if (fs.existsSync(testOutputPath)) {
      fs.unlinkSync(testOutputPath);
    }
  });

  afterEach(() => {
    // Clean up test files
    if (fs.existsSync(testOutputPath)) {
      fs.unlinkSync(testOutputPath);
    }
  });

  describe('processImage function', () => {
    it('should successfully resize an image', async () => {
      // Skip if test image doesn't exist
      if (!fs.existsSync(testImagePath)) {
        pending('Test image fjord.jpg not found in assets/full directory');
        return;
      }

      await processImage(testImagePath, testOutputPath, 100, 100);
      expect(fs.existsSync(testOutputPath)).toBeTrue();
    });

    it('should throw an error for invalid source path', async () => {
      const invalidPath = path.resolve(
        process.cwd(),
        'assets',
        'full',
        'nonexistent.jpg'
      );

      await expectAsync(
        processImage(invalidPath, testOutputPath, 100, 100)
      ).toBeRejected();
    });
  });

  describe('validateDimensions function', () => {
    it('should return true for valid dimensions', () => {
      expect(validateDimensions(100, 100)).toBeTrue();
      expect(validateDimensions(1, 1)).toBeTrue();
      expect(validateDimensions(5000, 5000)).toBeTrue();
    });

    it('should return false for invalid dimensions', () => {
      expect(validateDimensions(0, 100)).toBeFalse();
      expect(validateDimensions(100, 0)).toBeFalse();
      expect(validateDimensions(-1, 100)).toBeFalse();
      expect(validateDimensions(100, -1)).toBeFalse();
      expect(validateDimensions(5001, 100)).toBeFalse();
      expect(validateDimensions(100, 5001)).toBeFalse();
      expect(validateDimensions(NaN, 100)).toBeFalse();
      expect(validateDimensions(100, NaN)).toBeFalse();
    });
  });

  describe('generateCacheFilename function', () => {
    it('should generate correct cache filename', () => {
      const result = generateCacheFilename('fjord', 200, 300);
      expect(result).toBe('fjord-200x300.jpg');
    });

    it('should handle different filenames and dimensions', () => {
      expect(generateCacheFilename('test', 100, 100)).toBe('test-100x100.jpg');
      expect(generateCacheFilename('ameerIsTesting', 50, 75)).toBe(
        'ameerIsTesting-50x75.jpg'
      );
    });
  });
});
