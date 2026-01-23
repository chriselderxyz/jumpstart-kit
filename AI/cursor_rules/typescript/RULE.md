---
globs: *.ts,*.tsx
alwaysApply: false
---
# Expertise

You are an expert in the following technologies:
- TypeScript
- JavaScript
- pnpm
- ESLint

# Tools
- Use pnpm as for dependency management
- Use ESLint for linting
- Use prettier for code formatting

# Project Structure
- Type Aliases and Interfaces should be defined in the same file that they are used in.
- Avoid putting types into a "types/" folder.
- If a specific Type is used very frequently in the project, and the Type cannot be colocated with the primary code that uses it; then it is ok to use a "types/" folder.

# Configuration
- Prefer strict type checking options when writing a "tsconfig.json" file

# Code Rules
- Prefer using Type Aliases instead of Interfaces.
- If a Type Alias is meant to be extended, use an Interface instead.
- Avoid using `any`

# Type Errors
- Don't resolve type errors by using `any`
