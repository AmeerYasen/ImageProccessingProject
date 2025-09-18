# Image Processing API

An Express.js TypeScript API for resizing images on demand with intelligent caching for optimal performance.

## 🚀 Features

- **Image Resizing**: Resize images to any dimensions using Sharp library
- **Intelligent Caching**: Automatically caches resized images to avoid reprocessing
- **Error Handling**: Comprehensive error handling with appropriate HTTP status codes
- **TypeScript**: Fully typed codebase for better development experience
- **Testing**: Complete test suite using Jasmine and SuperTest
- **Code Quality**: ESLint and Prettier for consistent code formatting

## 📁 Project Structure

```
/
├── assets/
│   ├── full/          # Original images (place your .jpg files here)
│   └── thumb/         # Cached resized images (auto-generated)
├── src/               # Source code
│   ├── index.ts       # Main server entry point
│   ├── routes/        # Express routes
│   │   ├── index.ts   # Main router
│   │   └── api/
│   │       └── images.ts  # Image processing endpoint
│   ├── tests/         # Test files
│   │   ├── index.spec.ts  # API endpoint tests
│   │   └── utilities/
│   │       └── imageProcessor.spec.ts  # Utility tests
│   └── utilities/     # Utility modules
│       └── imageProcessor.ts  # Image processing logic
├── docs/              # Detailed documentation
├── dist/              # Compiled JavaScript (auto-generated)
├── package.json       # Dependencies and scripts
└── tsconfig.json      # TypeScript configuration
```

## 🛠 Setup and Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```

## 📋 Available Scripts

- `npm start` - Runs the production server on port 3000
- `npm run dev` - Runs the development server with hot reload
- `npm run build` - Compiles TypeScript to JavaScript
- `npm test` - Runs the complete test suite
- `npm run lint` - Lints the code for quality issues
- `npm run format` - Formats code using Prettier

## 🌐 API Endpoints

### Health Check
- **URL**: `GET /`
- **Description**: Basic health check for the API
- **Response**: JSON with status information

### Image Health Check
- **URL**: `GET /api/images/health`
- **Description**: Health check specifically for image processing service
- **Response**: JSON with service status

### Image Resizing
- **URL**: `GET /api/images`
- **Description**: Resize images with caching
- **Parameters**:
  - `filename` (string, required): Name of the image file without extension
  - `width` (number, required): Target width in pixels (1-5000)
  - `height` (number, required): Target height in pixels (1-5000)

#### Working Example URLs
```
http://localhost:3000/api/images?filename=fjord&width=200&height=200
http://localhost:3000/api/images?filename=fjord&width=100&height=150
http://localhost:3000/api/images?filename=fjord&width=500&height=300
```

#### Response Codes
- `200` - Success: Image processed and returned
- `400` - Bad Request: Missing or invalid parameters
- `404` - Not Found: Source image does not exist
- `500` - Internal Server Error: Image processing failed

## 🖼 Adding Images

1. Place your original images in the `assets/full/` directory
2. Images must be in `.jpg` format
3. Use the filename (without extension) in API requests

Example: If you have `assets/full/sunset.jpg`, use `filename=sunset` in your API call.

## 🧪 Testing

The project includes comprehensive tests for:
- Image processing utility functions
- API endpoint validation
- Error handling scenarios
- Caching behavior

Run tests with:
```bash
npm test
```

## 🔧 Configuration

### TypeScript
- Configured with strict mode for type safety
- Source maps enabled for debugging
- Output directory: `dist/`

### Image Processing
- Uses Sharp library for high-performance image processing
- JPEG output with 80% quality
- Fit mode: 'cover' with center positioning
- Maximum dimensions: 5000x5000 pixels

### Caching
- Cached images stored in `assets/thumb/`
- Filename format: `{original}-{width}x{height}.jpg`
- Automatic cache directory creation
- Cache hits serve files directly without processing

## 🐛 Troubleshooting

### Common Issues

1. **Image not found (404)**
   - Ensure the image exists in `assets/full/` directory
   - Check filename spelling and case sensitivity

2. **Invalid dimensions (400)**
   - Verify width and height are positive numbers
   - Ensure dimensions are within 1-5000 pixel range

3. **Build errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check TypeScript version compatibility

## 📝 Development Notes

- All code is strictly typed with TypeScript
- Error handling follows HTTP status code standards
- Modular architecture for easy maintenance
- Comprehensive logging for debugging
- Performance optimized with intelligent caching

## 🤝 Contributing

1. Ensure all tests pass: `npm test`
2. Lint code: `npm run lint`
3. Format code: `npm run format`
4. Build successfully: `npm run build`

## 📄 License

ISC License - See package.json for details.