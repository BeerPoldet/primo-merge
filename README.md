# Primo Merge

[![TypeScript version][ts-badge]][typescript-5-7]
[![Node.js version][nodejs-badge]][nodejs]

A TypeScript implementation of a 3-way array merge function that efficiently combines three sorted collections into a single sorted array in ascending order.

## Problem Statement

Implement a `merge` function with the following interface:

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

**Requirements:**
- Returns a sorted array in ascending order
- `collection_1` is already sorted from **max to min** (descending)
- `collection_2` and `collection_3` are already sorted from **min to max** (ascending)
- **No built-in sort functions allowed**

## Algorithm

The solution uses a **3-way merge** approach:

1. **`mergeAccending`**: Merges two ascending arrays using a two-pointer technique (O(n + m) time complexity)
2. **`merge3`**: First merges `collection_2` and `collection_3`, then merges the result with `collection_1` by starting from the smallest value in the descending array

**Time Complexity**: O(n + m + k) where n, m, k are the array lengths
**Space Complexity**: O(n + m + k) for the result array

## Getting Started

This project requires [Node.js][nodejs] (v22 or later) and npm.

### Setup

1. Clone the repository and navigate to the project directory
2. Install dependencies:

```sh
npm install
```

## Running the Project

### Run Unit Tests

Execute the test suite with comprehensive coverage:

```sh
npm test
```

This runs all unit tests using [Vitest][vitest], including tests for:
- `merge3`: 3-way merge with descending + 2 ascending arrays
- `mergeAccending`: 2-way merge of ascending arrays
- Edge cases: empty arrays, single elements, duplicates

### Run Tests in Watch Mode

For development, run tests in watch mode to automatically re-run on file changes:

```sh
npm run test:watch
```

### Build the Project

Transpile TypeScript to ES6:

```sh
npm run build
```

### Additional Scripts

- `npm run clean` - Remove coverage data, cache, and transpiled files
- `npm run lint` - Lint source files and tests
- `npm run prettier` - Reformat code with Prettier
- `npm run test:coverage` - Run tests and generate coverage report

## Usage Example

```typescript
import { merge3 } from './src/main.js';

// collection_1: descending (max to min)
// collection_2, collection_3: ascending (min to max)
const result = merge3([10, 5, 2], [0, 1, 3], [3, 4, 5]);

console.log(result);
// Output: [0, 1, 2, 3, 3, 4, 5, 5, 10]
```

## Project Structure

```
primo-merge/
├── src/
│   └── main.ts              # Implementation of merge functions
├── __tests__/
│   ├── unit/
│   │   └── main.test.ts     # Comprehensive unit tests
│   └── vitest.config.ts     # Vitest configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Technical Stack

- **[TypeScript][typescript]** 5.7 - Type-safe JavaScript
- **[Vitest][vitest]** - Fast unit testing framework with native ESM support
- **[ESLint][eslint]** - Code linting
- **[Prettier][prettier]** - Code formatting
- Native **[ES Modules][esm]**

### Why Vitest?

This project uses [Vitest][vitest] for unit testing because it:
- Has native support for ES modules
- Is faster than Jest, especially for large test suites
- Provides excellent TypeScript integration
- Has a better developer experience with mocks and types

[ts-badge]: https://img.shields.io/badge/TypeScript-5.7-blue.svg
[nodejs-badge]: https://img.shields.io/badge/Node.js-22-blue.svg
[nodejs]: https://nodejs.org/dist/latest-v22.x/docs/api/
[typescript]: https://www.typescriptlang.org/
[typescript-5-7]: https://devblogs.microsoft.com/typescript/announcing-typescript-5-7/
[eslint]: https://github.com/eslint/eslint
[prettier]: https://prettier.io
[esm]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
[vitest]: https://vitest.dev
