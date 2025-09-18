import express from 'express';
import imagesRouter from './api/images';

const routes = express.Router();

// asking if the server alive (hey man are you alive?)
routes.get('/', (req: express.Request, res: express.Response): void => {
  res.status(200).json({
    message: 'Image Processing API is running',
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

// API routes
routes.use('/api/images', imagesRouter);

export default routes;
