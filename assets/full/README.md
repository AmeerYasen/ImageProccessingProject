# Sample Images Needed

To fully test the image processing API, you need to add sample images to the `assets/full/` directory.

## Required Images

Place `.jpg` files in the `assets/full/` directory:

- `fjord.jpg` - Used in tests and documentation examples
- Any other `.jpg` images you want to process

## Image Requirements

- Format: JPEG (.jpg)
- Any reasonable size (the API will resize them)
- Recommended: At least 500x500 pixels for good resizing results

## Testing Without Images

The application is designed to handle missing images gracefully:
- Tests will skip image processing tests if no sample images are found
- API will return proper 404 errors for missing images
- All other functionality remains testable

## Adding Images

1. Copy your `.jpg` files to `assets/full/`
2. Use the filename (without extension) in API calls
3. Example: `assets/full/sunset.jpg` → API call with `filename=sunset`

## Example API Calls

Once you have images in place:
```
GET /api/images?filename=fjord&width=200&height=200
GET /api/images?filename=yourimage&width=100&height=150
```