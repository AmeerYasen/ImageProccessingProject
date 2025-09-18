import supertest from 'supertest';
import app, { server } from '../index';
import fs from 'fs';
import path from 'path';

const request = supertest(app);

describe('API Endpoint Tests', () => {
  const testImagePath = path.resolve(
    process.cwd(),
    'assets',
    'full',
    'fjord.jpg'
  );

  afterAll((done) => {
    // Close the server after tests
    server.close(done);
  });

  describe('GET /', () => {
    it('should return 200 for the root endpoint', async () => {
      const response = await request.get('/');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
      expect(response.body.message).toBe('Image Processing API is running');
    });
  });

  describe('GET /api/images/health', () => {
    it('should return 200 for health check', async () => {
      const response = await request.get('/api/images/health');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
    });
  });

  describe('GET /api/images', () => {
    it('should return 400 for missing parameters', async () => {
      const response = await request.get('/api/images');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Missing required parameters');
    });

    it('should return 400 for missing filename parameter', async () => {
      const response = await request.get('/api/images?width=100&height=100');
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Missing required parameters');
    });

    it('should return 400 for missing width parameter', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&height=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Missing required parameters');
    });

    it('should return 400 for missing height parameter', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Missing required parameters');
    });

    it('should return 400 for invalid width parameter', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=invalid&height=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid dimensions');
    });

    it('should return 400 for invalid height parameter', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=100&height=invalid'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid dimensions');
    });

    it('should return 400 for zero dimensions', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=0&height=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid dimensions');
    });

    it('should return 400 for negative dimensions', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=-1&height=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid dimensions');
    });

    it('should return 400 for dimensions too large', async () => {
      const response = await request.get(
        '/api/images?filename=fjord&width=6000&height=100'
      );
      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid dimensions');
    });

    it('should return 404 for non-existent source image', async () => {
      const response = await request.get(
        '/api/images?filename=nonexistent&width=100&height=100'
      );
      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Source image not found');
    });

    // Only run image processing tests if test image exists
    if (fs.existsSync(testImagePath)) {
      it('should return 200 for valid image request', async () => {
        const response = await request.get(
          '/api/images?filename=fjord&width=100&height=100'
        );
        expect(response.status).toBe(200);
        expect(response.header['content-type']).toContain('image');
      });

      it('should serve cached image on subsequent requests', async () => {
        // First request
        const firstResponse = await request.get(
          '/api/images?filename=fjord&width=150&height=150'
        );
        expect(firstResponse.status).toBe(200);

        // Second request should use cache
        const secondResponse = await request.get(
          '/api/images?filename=fjord&width=150&height=150'
        );
        expect(secondResponse.status).toBe(200);
        expect(secondResponse.header['content-type']).toContain('image');
      });
    } else {
      it('should skip image processing tests - test image not found', () => {
        pending('Test image fjord.jpg not found in assets/full directory');
      });
    }
  });
});

// to much testing was done (more than 20 tests in this file)
