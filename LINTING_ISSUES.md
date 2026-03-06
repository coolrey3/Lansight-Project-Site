# Linting Issues in Existing Code

This document tracks linting errors found in the legacy codebase. These should be fixed in future refactoring PRs.

## JS/script1.js

### Critical Errors:
1. **Line 45**: Variable `x` used in loop without declaration
   - Issue: `for (x = ingredients.length;x > 0;x--)` should be `for (let x = ingredients.length; x > 0; x--)`
   - Impact: Creates global variable pollution

2. **Lines 59-60**: Using undefined `request` variable instead of `req`
   - Issue: `var ingredientId = request.params.ingredientId;` should use `req.params`
   - Impact: Will throw ReferenceError at runtime

3. **Line 57**: Unused function parameters `req`, `res` in PUT endpoint
   - Impact: Function is incomplete/non-functional

### Recommendations:
- Declare loop variables with `let` or `var`
- Fix PUT endpoint to use correct parameter name (`req` not `request`)
- Complete or remove unused PUT endpoint

## JS/script2.js

### Errors:
1. **Line 4-5**: Using undefined variable `a`
   - Issue: `a = exports.a` and `console.log(a)` reference undefined `a`
   - Impact: Will throw ReferenceError

### Recommendations:
- Remove unused code or properly define variable

## JS/server.js

### Warnings:
1. **Line 12**: Unused variable `languages`
2. **Line 24**: Unused variable `ingredient` in GET endpoint
3. **Line 40**: Unused variable `ingredientId` in PUT endpoint

### Recommendations:
- Remove unused variables or implement intended functionality

## Testing Strategy

For CI/CD purposes, linting is currently set to **non-blocking** to allow tests to run.
Once these issues are fixed, we should:

1. Update `.github/workflows/ci.yml` to fail on linting errors
2. Enable strict mode in ESLint config
3. Add pre-commit hooks to prevent new linting issues

## Next Steps

Create separate PR to:
1. Fix all linting errors
2. Add proper variable declarations
3. Complete or remove incomplete functions
4. Enable strict linting in CI
