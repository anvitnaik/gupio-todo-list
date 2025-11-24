# Bootstrap Commands

This document contains the exact commands to set up and run the To-Do List app.

## Initial Setup

### 1. Create Project (if starting from scratch)

```bash
# Using npm
npm create vite@latest todo-list-app -- --template react-ts
cd todo-list-app

# Or using the existing project structure
# (This project is already scaffolded)
```

### 2. Install Dependencies

```bash
npm install
```

This installs all dependencies including:
- React 18.2.0
- React DOM 18.2.0
- TypeScript 5.3.3
- Vite 5.0.8
- Tailwind CSS 3.4.0
- Jest 29.7.0
- React Testing Library 14.1.2
- And all other dev dependencies

### 3. Verify Installation

```bash
# Check that all packages are installed
npm list --depth=0
```

## Development

### Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is busy).

## Testing

### Run Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Building

### Create Production Build

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Dependencies Added

### Runtime Dependencies
- `react` ^18.2.0
- `react-dom` ^18.2.0

### Development Dependencies
- `@testing-library/jest-dom` ^6.1.5
- `@testing-library/react` ^14.1.2
- `@testing-library/user-event` ^14.5.1
- `@types/jest` ^29.5.11
- `@types/react` ^18.2.43
- `@types/react-dom` ^18.2.17
- `@vitejs/plugin-react` ^4.2.1
- `autoprefixer` ^10.4.16
- `jest` ^29.7.0
- `jest-environment-jsdom` ^29.7.0
- `postcss` ^8.4.32
- `tailwindcss` ^3.4.0
- `ts-jest` ^29.1.1
- `typescript` ^5.3.3
- `vite` ^5.0.8

## Quick Start (All Commands)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. (In another terminal) Run tests
npm test

# 4. Build for production
npm run build
```

## Troubleshooting

### Port Already in Use

If port 5173 is busy, Vite will automatically use the next available port. Check the terminal output for the actual URL.

### Tests Not Running

Make sure `ts-jest` is installed:
```bash
npm install --save-dev ts-jest
```

### Tailwind Not Working

Ensure PostCSS is configured. The `postcss.config.js` file should be in the root directory.

### TypeScript Errors

Run:
```bash
npx tsc --noEmit
```

This will check for TypeScript errors without building.



