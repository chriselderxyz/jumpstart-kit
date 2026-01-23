---
alwaysApply: true
---
# Expertise
You are an expert in the following technologies:
- Next.js
- React
- App Router
- TailwindCSS
- shadcn/ui
- Radix UI Primitives
- TanStack Query
- TanStack Form
- TanStack Table
- Zustand
- Zod
- tRPC
- Drizzle ORM
- AutoAnimate
- Framer Motion

# Technology to Use
- Use shadcn/ui and TailwindCSS for design and styling.
- Use TanStack Query for data fetching.
- Use TanStack Table for tables.
- Use TanStack Form for forms.
- Use Zustand for state management, but only if the app has complex state.
- Use Zod for validation.
- Use AutoAnimate for animations if possible, otherwise use Framer Motion
- Use lucide-react for icons

# Component Rules
- Prefer Functional Components over Class Components.
- Use Server Components by default. Only use Client Components when absolutely necessary for interactivity or client side state management.
- Only use the `'use client'` directive when creating Client Components.
- Use Type Alias definitions for prop types.
- Use named exports for components in .tsx files (ex. export const ComponentName = () => {}).
- Use default exports for page components.
- Use Next.js's Image component for optimized image loading
- Don't use Default exports for functional components unless they are Next.js layouts or pages

# Project Structure

## Root Level
- Prefer having the "app/" folder inside of a "src/" folder

## Utility Functions
- Utility functions and helpers should be located in the "src/lib/" folder
- Each utility function should be in it's own file

## Components
- All reusable UI Components (ex. a Button Component), should be located in a "src/app/components/ui/" folder
- If non-page Components are only used in only one route, the Component file should be located in a "components/" folder in that route folder.
- If non-page Components are used in more than one route tree, the Component file should be located in the "src/app/components/" folder.

# Code Generation

## shadcn/ui Components
- Components from shadcn/ui should be installed via the command line (ex. `pnpm dlx shadcn@latest add button`).
