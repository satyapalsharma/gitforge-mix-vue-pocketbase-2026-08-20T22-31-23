# Contributing

Thank you for your interest in contributing to this project! Please follow these guidelines to help us maintain a high-quality codebase.

## Development Setup

1. **Fork and clone** the repository.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Create a branch** for your feature or bugfix:
   ```bash
   git checkout -b feature/my-new-feature
   ```
4. **Configure environment**: Copy `.env.example` to `.env` and fill in the required values (PocketBase URL, etc.).

## Running Tests

```bash
# Run unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint
```

## Code Style

- **Language**: TypeScript with strict mode enabled.
- **Style guide**: Follow the existing patterns in the codebase.
- **Linting**: All code must pass `npm run lint`.
- **Formatting**: Use Prettier (or the configured formatter) with the project's `.editorconfig` settings.
- **Commits**: Use clear, descriptive commit messages. Consider [Conventional Commits](https://www.conventionalcommits.org/) format.
- **Imports**: Group imports (external, internal, types) and sort them alphabetically.
- **Naming**: Use PascalCase for components/types, camelCase for variables/functions, kebab-case for file names.

## Pull Request Guidelines

1. **Keep PRs focused**: One feature or bugfix per PR.
2. **Update documentation**: If your change affects usage, update the README or relevant docs.
3. **Add tests**: Include unit tests for new logic and update existing tests when fixing bugs.
4. **Ensure CI passes**: All checks (lint, tests, build) must pass.
5. **Describe your change**: Write a clear PR description explaining what, why, and how.
6. **Link issues**: Reference related issues (e.g., `Closes #123`).
7. **Request review**: Assign at least one maintainer for review.

Thank you for contributing!
