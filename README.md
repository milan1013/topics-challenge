# Topics Challenge

React application for visualizing topics data with interactive word clouds, sentiment analysis, and detailed topic information.

## Features

- Topics visualization with volume-based word cloud
- Interactive topic details including:
  - Sentiment analysis breakdown
  - Daily volume trends
  - Page type distribution
  - Related search queries
- Full TypeScript implementation
- Unit tests with Vitest and React Testing Library

## Tech Stack

- React 19.1.1
- TypeScript
- Vite
- Tailwind CSS 4.1.11
- Axios
- Radix UI
- Vitest
- React Testing Library

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

## Setup

Clone and install dependencies:

```bash
git clone <repository-url>
cd topics-challenge
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

Visit `http://localhost:5173` to view the application.

## Testing

This project includes unit tests.

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

Test specific files:

```bash
# Test a specific file
npm test useTopics.test.ts

# Test files matching a pattern
npm test -- --grep "useTopics"
```

## Code Quality

Check code for linting errors:

```bash
npm run lint
```

Auto-fix linting issues:

```bash
npm run lint:fix
```

Format code with Prettier:

```bash
npm run format
```

Check if code is properly formatted:

```bash
npm run format:check
```

Run TypeScript type checking:

```bash
npm run type-check
```

## Data Source

The application loads topics data from `/public/topics.json` which contains:

- Topic information (id, label, volume, type)
- Sentiment analysis data
- Daily volume trends
- Page type distribution
- Related search queries

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use meaningful component and variable names
- Implement proper error handling

### Component Architecture

- **Atoms**: Basic UI elements (buttons, inputs)
- **Molecules**: Simple component combinations
- **Organisms**: Complex, feature-rich components

### Testing Guidelines

- Write tests for all custom hooks
- Mock external dependencies (axios, etc.)
- Test both success and error scenarios
- Maintain high test coverage

## License

This project is for educational/interview purposes.
