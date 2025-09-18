Excellent. These instructions are perfectly structured and provide a crystal-clear path to a successful project. I will now create the definitive project plan based *exclusively* on this text.

This plan will serve as your step-by-step guide. Follow it, and you will meet every requirement.

---

### **Definitive Project Plan: Image Processing API**

This plan is structured to directly map to the "Parts" outlined in your instructions.

### **Phase 0: Fulfilling "Part 2: Project Setup and Architecture"**

First, we will build the project's foundation.

#### **1. Create the Scalable Project Structure**

*   **Requirement:** *Keep source code separate from compiled code. Place tests in their own folder. Create image processing logic in a separate module.*
*   **Action:**
    1.  Create the project directory and initialize Git:
        ```bash
        mkdir image-processing-api && cd image-processing-api
        git init
        ```
    2.  Create the required folder structure:
        ```
        /
        ├── assets/
        │   ├── full/          # Place original images like 'fjord.jpg' here
        │   └── thumb/         # The cache folder for resized images
        ├── src/               # <-- SOURCE CODE FOLDER
        │   ├── index.ts
        │   ├── routes/
        │   │   ├── index.ts
        │   │   └── api/
        │   │       └── images.ts
        │   ├── tests/         # <-- DEDICATED TESTS FOLDER
        │   │   ├── index.spec.ts
        │   │   └── utilities/
        │   │       └── imageProcessor.spec.ts
        │   └── utilities/     # <-- SEPARATE MODULE
        │       └── imageProcessor.ts
        ├── package.json
        ├── tsconfig.json
        # ... other config files ...
        ```
    3.  Configure `tsconfig.json` to separate source (`src`) from compiled (`dist`) code:
        ```json
        {
          "compilerOptions": {
            "target": "es6",
            "module": "commonjs",
            "outDir": "./dist",
            "rootDir": "./src",
            "strict": true,
            "esModuleInterop": true
          }
        }
        ```

#### **2. Configure `package.json` Correctly**

*   **Requirement:** *Contain `dependencies` and `devDependencies`. Categorize them correctly.*
*   **Action:**
    1.  Initialize `package.json`: `npm init -y`
    2.  Install **production `dependencies`**:
        ```bash
        npm install express sharp
        ```
    3.  Install **`devDependencies`**:
        ```bash
        npm install --save-dev typescript @types/express @types/sharp @types/node jasmine @types/jasmine ts-node eslint prettier eslint-config-prettier eslint-plugin-prettier @typescript-eslint/eslint-plugin @typescript-eslint/parser supertest @types/supertest nodemon
        ```

#### **3. Create the Required NPM Scripts**

*   **Requirement:** *Create five specific scripts that execute without errors.*
*   **Action:** Add the following `scripts` block to your `package.json`:
    ```json
    "scripts": {
      "build": "npx tsc",
      "start": "node dist/index.js",
      "test": "npm run build && jasmine",
      "lint": "eslint . --ext .ts",
      "format": "prettier --write \"src/**/*.ts\""
    }
    ```

---

### **Phase 1: Fulfilling "Part 1: Core Functionality"**

Now, we will build the application's features.

#### **1. Set Up the Express Server**

*   **Requirement:** *Starts with `npm start`, has an accessible endpoint returning 200.*
*   **Action:**
    *   In `src/index.ts`, create the server entry point.
    *   In `src/routes/index.ts`, create the main router.
    *   In `src/routes/api/images.ts`, create the specific endpoint.

#### **2. Implement the Image Processing Endpoint with Caching & Error Handling**

*   **Requirement:** *Accepts parameters, caches results, handles all specified errors with correct status codes.*
*   **Action:**
    1.  **Create the separate module** in `src/utilities/imageProcessor.ts`:
        ```typescript
        import sharp from 'sharp';

        const processImage = async (
          source: string,
          target: string,
          width: number,
          height: number
        ): Promise<void> => {
          await sharp(source).resize(width, height).toFile(target);
        };

        export default processImage;
        ```
    2.  **Implement the complete endpoint logic** in `src/routes/api/images.ts`:
        ```typescript
        import express from 'express';
        import path from 'path';
        import fs from 'fs';
        import processImage from '../../utilities/imageProcessor';

        const imagesRouter = express.Router();

        imagesRouter.get('/', async (req: express.Request, res: express.Response): Promise<void> => {
          // 1. Parameter Validation (Handles missing & invalid values)
          const filename = req.query.filename as string;
          const widthStr = req.query.width as string;
          const heightStr = req.query.height as string;

          if (!filename || !widthStr || !heightStr) {
            res.status(400).send('Error: Missing filename, width, or height parameter.');
            return;
          }

          const width = parseInt(widthStr);
          const height = parseInt(heightStr);

          if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
            res.status(400).send('Error: Invalid width or height. Must be positive numbers.');
            return;
          }

          // 2. File Path Setup
          const sourcePath = path.resolve(`./assets/full/${filename}.jpg`);
          // Use a dynamic filename for the cache to support multiple sizes
          const targetPath = path.resolve(`./assets/thumb/${filename}-${width}x${height}.jpg`);

          // 3. Source File Existence Check
          if (!fs.existsSync(sourcePath)) {
            res.status(404).send('Error: Source image not found.');
            return;
          }

          // 4. Caching Logic
          if (fs.existsSync(targetPath)) {
            res.sendFile(targetPath);
            return; // Serve cached image and stop
          }

          // 5. Image Processing (First Request)
          try {
            await processImage(sourcePath, targetPath, width, height);
            res.sendFile(targetPath);
          } catch (error) {
            res.status(500).send('Error processing image.');
          }
        });

        export default imagesRouter;
        ```

---

### **Phase 2: Fulfilling "Part 3: Code Quality and Testing"**

Finally, we will verify the code's quality and functionality.

#### **1. Write Unit Tests for the Utility**

*   **Requirement:** *Use Jasmine to test the image processing function directly.*
*   **Action:** In `src/tests/utilities/imageProcessor.spec.ts`:
    ```typescript
    import processImage from '../../utilities/imageProcessor';
    import fs from 'fs';

    describe('Image Processing Utility', () => {
      it('successfully resizes an image', async () => {
        const target = './assets/thumb/test-fjord-100x100.jpg';
        await processImage('./assets/full/fjord.jpg', target, 100, 100);
        expect(fs.existsSync(target)).toBeTrue();
        // Cleanup
        fs.unlinkSync(target);
      });
    });
    ```

#### **2. Write API Endpoint Tests**

*   **Requirement:** *Use Jasmine and SuperTest for endpoint testing, covering success and error cases.*
*   **Action:** In `src/tests/index.spec.ts`:
    ```typescript
    import supertest from 'supertest';
    import app from '../index'; // Assuming app is exported from index.ts

    const request = supertest(app);

    describe('API Endpoint Tests', () => {
      it('should return 200 for a valid image request', async () => {
        const response = await request.get('/api/images?filename=fjord&width=100&height=100');
        expect(response.status).toBe(200);
      });

      it('should return 400 for missing parameters', async () => {
        const response = await request.get('/api/images?filename=fjord');
        expect(response.status).toBe(400);
      });

      it('should return 404 for a non-existent source image', async () => {
        const response = await request.get('/api/images?filename=doesnotexist&width=100&height=100');
        expect(response.status).toBe(404);
      });
    });
    ```

#### **3. Final Quality and TypeScript Checks**

*   **Requirement:** *All code is typed TypeScript. Lint and format scripts run without errors.*
*   **Action:**
    1.  **Review Code:** Go through all `.ts` files and ensure every function has typed parameters and return values (e.g., `(req: express.Request, res: express.Response): Promise<void>`). Remove any usage of the `any` type.
    2.  **Run Quality Scripts:** Before submission, run these commands and ensure they complete without any errors:
        ```bash
        npm run lint
        npm run format
        npm test
        ```

### **Phase 3: Documentation and Submission**

#### **1. Create the `README.md`**

*   **Requirement:** *Document the working URL for the endpoint.*
*   **Action:** Create a `README.md` file with this content:
    ```markdown
    # Image Processing API

    An API to resize images on demand with caching for efficiency.

    ## Setup

    1.  Install dependencies: `npm install`
    2.  Build the project: `npm run build`

    ## Available Scripts

    -   `npm start`: Runs the production server on port 3000.
    -   `npm test`: Runs the automated test suite.
    -   `npm run lint`: Lints the code for quality checks.
    -   `npm run format`: Formats the code.

    ## API Endpoint

    The endpoint for resizing images is `/api/images`.

    ### Parameters

    -   `filename` (string): The name of the source image (e.g., `fjord`).
    -   `width` (number): The target width in pixels.
    -   `height` (number): The target height in pixels.

    ### Working Example URL

    `http://localhost:3000/api/images?filename=fjord&width=200&height=200`
    ```

This comprehensive plan covers every single requirement from your instructions. Following these steps will lead to a complete and successful project.