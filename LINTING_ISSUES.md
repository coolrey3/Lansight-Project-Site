# Linting Issues in Existing Code

This document tracks linting errors found in the legacy codebase. These should be fixed in future refactoring PRs.

## ✅ Fixed Issues (2026-03-14)

All documented linting issues have been resolved in PR #[pending].

### JS/script1.js - ✅ ALL FIXED

1. **Line 45**: Variable `x` used in loop without declaration
   - ✅ **FIXED**: Changed `for (x = ingredients.length;x > 0;x--)` to `for (var x = ingredients.length; x > 0; x--)`
   - Impact: Eliminated global variable pollution

2. **Lines 59-60**: Using undefined `request` variable instead of `req`
   - ✅ **FIXED**: Changed `request.params` and `request.body` to `req.params` and `req.body`
   - Impact: Function now works correctly without ReferenceError

3. **Line 57**: Incomplete PUT endpoint
   - ✅ **FIXED**: Completed PUT endpoint with proper logic to update ingredients by ID
   - Added validation, error handling, and response logic
   - Impact: PUT endpoint is now fully functional

### JS/script2.js - ✅ ALL FIXED

1. **Line 4-5**: Using undefined variable `a`
   - ✅ **FIXED**: Removed `a = exports.a` and `console.log(a)` as they were unused
   - Impact: Eliminated ReferenceError

### JS/server.js - ✅ ALL FIXED

1. **Line 12**: Unused variable `languages`
   - ✅ **FIXED**: Removed unused `languages` variable declaration

2. **Line 24**: Unused variable `ingredient` in GET endpoint
   - ✅ **FIXED**: Removed unused `var ingredient = req.body;` from GET handler

3. **Line 40**: Unused variable `ingredientId` in PUT endpoint
   - ✅ **FIXED**: Removed unused `var ingredientId = req.param.ingredientId;`
   - Note: Function already uses `req.params.ingredientId` directly in the loop

## Summary of Changes

**Files Modified:** 3
- JS/script1.js: Fixed loop variable declaration, fixed undefined request variable, completed PUT endpoint
- JS/script2.js: Removed undefined variable usage
- JS/server.js: Removed 3 unused variable declarations

**Impact:**
- Eliminated all global variable pollution
- Fixed all ReferenceErrors
- Completed incomplete PUT endpoint functionality
- Cleaned up unused code

## Next Steps

Now that code quality issues are resolved, we can:

1. ✅ Add ESLint configuration to prevent future issues
2. ✅ Add Prettier for consistent code formatting
3. ✅ Enable strict linting in CI/CD
4. ✅ Add pre-commit hooks to catch issues before commit

## Testing Strategy

For CI/CD purposes, linting should be:
1. Added to `package.json` scripts
2. Configured with `.eslintrc.js` or `.eslintrc.json`
3. Enabled in `.github/workflows/ci.yml` to fail on errors
4. Paired with Prettier for auto-formatting
