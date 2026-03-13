# Contributing to LabSafe XR

Thanks for your interest in contributing! Here's how to get started.

## Development Setup

1. Fork and clone the repository
2. `cd client && npm install`
3. Copy `.env.example` to `.env` and add your API keys
4. Run `npm run dev` to start the dev server

## Guidelines

- **Code Style**: Run `npm run lint` before committing
- **Commits**: Use clear, descriptive commit messages
- **Branches**: Create feature branches from `main` (e.g. `feature/add-new-module`)
- **Pull Requests**: Describe what you changed and why

## Adding a New Lab Module

1. Define the module in `src/data/modules.ts` (follow the `LabModule` interface)
2. Add quiz questions in `src/data/quizzes.ts` (follow the `ModuleQuiz` interface)
3. Add translations in `src/data/translations.ts` if needed

## Reporting Issues

Open an issue with:
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS info
