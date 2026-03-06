# Testing Infrastructure

This document describes the testing and CI/CD setup for the Lansight project.

## Testing Framework

- **Jest**: Modern JavaScript testing framework
- **Supertest**: HTTP assertions for API endpoint testing

## Available Scripts

```bash
# Run all tests
npm test

# Run tests in watch mode (useful during development)
npm run test:watch

# Generate code coverage report
npm run test:coverage

# Run linter
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check if code is properly formatted
npm run format:check
```

## Test Structure

Tests are located in `JS/__tests__/` directory:

- `server.test.js` - Tests for the refactored API endpoints
- `script1.test.js` - Placeholder tests and refactoring recommendations for script1.js

## Code Coverage

Coverage reports are generated in the `coverage/` directory after running `npm run test:coverage`.

Current coverage thresholds (configured in `jest.config.js`):
- Branches: 50%
- Functions: 50%
- Lines: 50%
- Statements: 50%

## Linting

- **ESLint**: Code quality and style checking
- **Prettier**: Code formatting

Configuration files:
- `eslint.config.js` - ESLint rules
- `.prettierrc` - Prettier formatting options

## Continuous Integration

The project uses GitHub Actions for CI/CD. The workflow (`.github/workflows/ci.yml`) runs on:
- Every push to `master` branch
- Every pull request to `master` branch

### CI Pipeline Steps

1. **Test Job** (runs on Node.js 16.x, 18.x, 20.x):
   - Checkout code
   - Install dependencies
   - Run linter
   - Check code formatting
   - Run tests
   - Generate coverage report
   - Upload coverage to Codecov (optional, requires token)

2. **Build Job** (runs after tests pass):
   - Checkout code
   - Install dependencies
   - Run Grunt build

## Refactoring Recommendations

Several files need refactoring to be properly testable:

### script1.js Issues:
1. Server starts immediately on `require()` - should export app instead
2. Uses deprecated `req.param` - should use `req.params`
3. Missing proper error handling
4. DELETE endpoint has logic issues with loop iteration

### Suggested Improvements:
```javascript
// Instead of:
app.listen(3000, function() { ... });

// Do this:
module.exports = app;

// And create a separate start.js:
const app = require('./server');
app.listen(3000, () => console.log('Server running on port 3000'));
```

## Running Tests Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests:
   ```bash
   npm test
   ```

3. Check code quality:
   ```bash
   npm run lint
   npm run format:check
   ```

## Adding New Tests

1. Create test files in `JS/__tests__/` with `.test.js` suffix
2. Use Jest's `describe`, `it`, and `expect` syntax
3. For API testing, use Supertest to make HTTP requests
4. Run `npm run test:coverage` to ensure coverage thresholds are met

## Future Improvements

- [ ] Refactor server files to export apps instead of starting servers
- [ ] Add integration tests for Grunt build process
- [ ] Add E2E tests for the full application
- [ ] Increase code coverage to 80%+
- [ ] Add pre-commit hooks with Husky
- [ ] Set up Codecov for coverage tracking
