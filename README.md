# Todo App

A simple, clean To-Do application built with React, TypeScript, and Tailwind CSS.

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Clean, modern UI with smooth transitions
- In-memory storage with demo tasks

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4
- **Testing**: Vitest + React Testing Library
- **Linting**: ESLint 9 with flat config

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Testing

```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test:run
```

### Linting

```bash
npm run lint
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Header/       # App title and task count
    TodoInput/    # Form for adding new tasks
    TodoItem/     # Individual task item
    TodoList/     # Container for task items
  data/
    initialTodos.ts   # Demo tasks
  types/
    todo.ts          # TypeScript interfaces
  App.tsx           # Root component with state
  main.tsx          # Entry point
```
