import express from 'express';
import path from 'path';
import routes from './routes';

const app = express();
const port = process.env.PORT || 3000;

// Middleware for static files
app.use('/assets', express.static(path.join(__dirname, '../assets')));

// Routes
app.use('/', routes);

// Start server
const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

// Export app for testing
export default app;
export { server };
