# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start

**Install dependencies:**
```
npm install
```

**Development server:**
```
npm run dev
```
The app runs on `http://localhost:5173` by default (Vite).

**Building for production:**
```
npm run build
```
This runs type checking (`tsc -b`) then Vite build.

**Linting:**
```
npm run lint
```
Uses ESLint with TypeScript support and React hooks/refresh rules.

**Type generation from Supabase:**
```
npm run type-gen
```
Generates TypeScript types from the remote Supabase schema into `src/database.types.ts`.

## Project Architecture

### Overview
This is a React-based social blogging/logging application built with TypeScript and Vite. It uses Supabase for authentication and data persistence.

### Tech Stack
- **Frontend**: React 19 + TypeScript
- **Build tool**: Vite 6
- **Routing**: React Router v7
- **State management**: Zustand, React Query v5
- **Styling**: Tailwind CSS v4 + shadcn/ui components (Radix UI)
- **Backend**: Supabase (PostgreSQL, Auth, PostgREST API)
- **Form/UI**: Sonner (toasts), Lucide icons, Embla (carousel)

### Directory Structure

```
src/
├── pages/                 # Page-level components (routed)
│   ├── sign-in-page.tsx
│   ├── sign-up-page.tsx
│   ├── index-page.tsx
│   ├── post-detail-page.tsx
│   ├── profile-detail-page.tsx
│   └── ...
├── components/
│   ├── layout/
│   │   └── global-layout.tsx  # Root layout with header, nav, etc.
│   └── ui/                    # shadcn/ui components
│       ├── button.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       └── ...
├── hooks/
│   └── mutations/            # React Query mutation hooks
│       └── use-sign-up.ts
├── api/
│   └── auth.ts              # Authentication API calls
├── lib/
│   ├── supabase.ts          # Supabase client initialization
│   └── utils.ts             # Utility functions
├── database.types.ts        # Generated Supabase types
├── root-route.tsx           # Router configuration
├── main.tsx                 # React entry point
└── index.css                # Global styles
```

### Data Flow
1. **Pages** import from `components/` and `hooks/`
2. **Hooks** use React Query mutations (`src/hooks/mutations/`) which call functions from `src/api/`
3. **API functions** use the Supabase client from `src/lib/supabase.ts`
4. **Supabase client** is configured with environment variables for the hosted project

### Routing
Routes are defined in `src/root-route.tsx` using React Router. Key routes:
- `/sign-in`, `/sign-up` - Authentication pages
- `/` - Home/index page
- `/post/:postId` - Individual post view
- `/profile/:userId` - User profile view
- `/forget-password`, `/reset-password` - Password recovery

All routes are wrapped in `<GlobalLayout />` which provides consistent layout/navigation.

### Database & Environment
- Supabase project: `nvsmhgubwutatlqrhszb` (see `.env`)
- Types are generated with `npm run type-gen` into `src/database.types.ts`
- Local development uses Supabase CLI (`supabase/config.toml`)

### Configuration Notes

**Path alias:** `@/` resolves to `src/` (configured in `vite.config.ts`)

**ESLint rules:** Some strict rules are disabled in `eslint.config.js`:
- `@typescript-eslint/no-unused-vars`: off
- `@typescript-eslint/no-explicit-any`: off

**Prettier:** Configured with Tailwind CSS plugin for class sorting (`.prettierrc.json`)

**TypeScript:** Uses TypeScript 5.8 with separate configs for app and Node tools.
