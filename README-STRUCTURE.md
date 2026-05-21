# Project Structure Guide

## Overview
This is a Next.js 16+ application for Document Management System with Inward & Outward document tracking.

## Directory Structure

```
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── documents/            # Documents API endpoints
│   │   │   ├── route.ts          # GET (list), POST (create)
│   │   │   └── [id]/route.ts     # GET, PUT, DELETE specific document
│   │   └── [other-routes]/       # Add more API routes as needed
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── [other-pages]/            # Additional page routes
│
├── components/                   # Reusable Components
│   ├── ui/                       # UI Components (Button, Card, etc.)
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── [other-ui]/
│   ├── layout/                   # Layout Components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── [other-layout]/
│   └── [feature-components]/     # Feature-specific components
│
├── hooks/                        # Custom React Hooks
│   ├── useDocuments.ts           # Document management hook
│   └── [other-hooks]/
│
├── contexts/                     # React Context Providers
│   ├── DocumentContext.tsx       # Document state management
│   └── [other-contexts]/
│
├── lib/                          # Utility Functions & Libraries
│   ├── utils.ts                  # General utilities
│   └── [other-utilities]/
│
├── styles/                       # Global Styles & CSS Variables
│   ├── variables.css             # CSS custom properties
│   └── [other-styles]/
│
├── public/                       # Static Assets
│   ├── favicon.png
│   └── [other-assets]/
│
└── Configuration Files
    ├── next.config.ts
    ├── tsconfig.json
    ├── package.json
    ├── postcss.config.mjs
    ├── eslint.config.mjs
    ├── .env.example              # Environment variables template
    └── .gitignore
```

## Key Files & Their Purposes

### API Routes (`app/api/`)
- **documents/route.ts**: Handles GET (fetch all documents) and POST (create new document)
- **documents/[id]/route.ts**: Handles GET (fetch single), PUT (update), DELETE operations

### Components (`components/`)
- **UI Components**: Reusable UI building blocks (Button, Card, etc.)
- **Layout Components**: Page layout structures (Header, Sidebar, Footer)
- **Feature Components**: Feature-specific components (should be organized by feature)

### Hooks (`hooks/`)
- Custom React hooks for data fetching, state management, etc.
- Example: `useDocuments` for document management

### Contexts (`contexts/`)
- React Context for global state management
- Example: `DocumentContext` for document-related global state

### Utilities (`lib/`)
- `utils.ts`: Common utility functions (cn, formatDate, formatFileSize, etc.)
- Add domain-specific utilities as needed

### Styles (`styles/`)
- CSS variables and custom CSS utilities
- Global styling setup and theme configuration

## How to Use This Structure

### Adding a New Route
1. Create a folder in `app/` (e.g., `app/documents`)
2. Create `page.tsx` in that folder
3. Use layout components and custom components

### Adding a New API Endpoint
1. Create required folders in `app/api/` (e.g., `app/api/users`)
2. Create `route.ts` with your handlers
3. Use TypeScript for type safety

### Adding a New Component
1. Place UI components in `components/ui/`
2. Place layout components in `components/layout/`
3. Place feature-specific components in `components/[feature-name]/`

### Adding Custom Hooks
1. Create `.ts` files in `hooks/` folder
2. Export hook functions with proper naming (`useXxx`)
3. Use in components with `"use client"` directive

### Adding Context/State
1. Create provider files in `contexts/`
2. Export both the provider and hook for accessing context
3. Wrap your app with provider in root layout if needed

## Environment Variables
Copy `.env.example` to `.env.local` and configure as needed:
```bash
cp .env.example .env.local
```

## Running the Project
```bash
npm run dev      # Development server on port 5000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Best Practices
- Keep components small and focused
- Use TypeScript for better type safety
- Place components close to where they're used
- Use custom hooks to extract component logic
- Keep utilities and helpers in `lib/`
- Use CSS variables for consistent theming
- Follow the naming conventions in this structure
