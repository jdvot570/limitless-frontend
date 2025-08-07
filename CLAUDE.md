# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a Next.js 15.4.6 React application for Limitless, a health and biomarker testing service. Complete brand redesign with Limitless.today color scheme, internationalization setup, comprehensive component library with shadcn/ui, and SEO optimizations.

## Development Commands
- `npm run dev` - Start development server with Turbopack (opens at http://localhost:3000)
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## Architecture & Code Structure

### Key Technologies Stack
- **Framework**: Next.js 15.4.6 with App Router and internationalization
- **Styling**: Tailwind CSS v4 with Limitless.today brand colors
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Animations**: Framer Motion for scroll effects and interactions
- **Forms**: React Hook Form with Zod validation
- **Authentication**: NextAuth.js with Prisma adapter
- **Icons**: Lucide React icon library
- **TypeScript**: Strict configuration enabled
- **Fonts**: Mulish font family (200-900 weights)

### Brand Design System
- **Primary Colors**: Orange/amber (#d97706) for primary actions
- **Background**: Warm beige (#f7f5f2) main background
- **Secondary**: Darker beige (#ede8e0) for sections
- **Accent**: Light blue/teal (#b8d4d9) for accents
- **Text**: Dark charcoal (#1a1a1a) for primary text
- **Dark Mode**: Complete dark theme support with adjusted colors

### Component Architecture
- **UI Components**: `components/ui/` - shadcn/ui components (button, card, form, dialog, etc.)
- **Section Components**: `components/sections/` - Page sections (hero, pricing, faq, etc.)
- **Page Components**: `components/pages/` - Full page layouts (landing, form, home)
- **Auth Components**: `components/auth/` - Authentication-related components
- **SEO Components**: `components/seo/` - SEO and metadata components
- **Providers**: `components/providers/` - Context providers

### Internationalization Setup
- **Supported Locales**: English (en), French (fr), Dutch (nl)
- **Message Files**: `messages/` directory with locale-specific translations
- **Middleware**: Route-based locale detection and redirection
- **Hooks**: Custom translation hooks in `hooks/` directory
- **URL Structure**: `/[locale]/` prefix for all routes

### App Router Structure
```
app/
├── [locale]/           # Internationalized routes
│   ├── page.tsx       # Landing page
│   ├── form/          # Form pages
│   ├── auth/          # Authentication pages
│   └── layout.tsx     # Locale-specific layout
├── api/               # API routes
│   └── auth/          # NextAuth.js configuration
├── globals.css        # Global styles with Limitless brand
├── layout.tsx         # Root layout
├── robots.txt         # SEO robots file
└── sitemap.ts         # Dynamic sitemap generation
```

### Forms & Validation
- **React Hook Form**: Form state management
- **Zod Schemas**: Located in `lib/schemas/` for validation
- **Custom Components**: Form components with Limitless styling
- **Error Handling**: Integrated validation and error display

### SEO & Performance Optimizations
- **Structured Data**: JSON-LD for rich snippets
- **Image Optimization**: Next.js Image with remote patterns
- **Security Headers**: Custom headers in next.config.ts
- **Compression**: Built-in compression and optimization
- **Metadata**: Complete OpenGraph and Twitter Card support

## Development Best Practices

### React/Next.js Best Practices
- Use Server Components by default, Client Components only when needed (`"use client"`)
- Leverage Next.js App Router with proper metadata and SEO optimization
- Implement proper loading.tsx and error.tsx boundary files
- Use React.Suspense for data fetching and lazy loading
- Prefer composition over prop drilling - use compound components pattern
- Extract reusable logic into custom hooks
- Use React.memo(), useMemo(), useCallback() judiciously for performance
- Implement proper error boundaries with meaningful error messages

### State Management (Zustand Ready)
- Prepare for Zustand integration for complex client state
- Keep server state separate from client state
- Use React Query/SWR for server state management
- Implement proper state normalization for complex data structures
- Avoid prop drilling with context or state management solutions
- Use reducer pattern for complex state logic

### Component Architecture Patterns
```
components/
├── ui/              # Atomic design - atoms (button, input)
├── sections/        # Organisms - complex UI sections  
├── pages/           # Templates - page-level components
├── features/        # Feature-specific components
└── layouts/         # Layout components
```

### shadcn/ui Best Practices
- Always use provided shadcn/ui components as base
- Extend components through composition, not modification
- Use `cn()` utility for conditional styling
- Leverage Radix UI primitives for accessibility
- Create compound components for complex UI patterns
- Use proper TypeScript interfaces for component props

### Tailwind CSS Architecture
- Follow utility-first methodology
- Use design tokens defined in tailwind.config
- Create semantic color classes in globals.css for brand consistency
- Use responsive design with mobile-first approach
- Implement proper spacing scale (4px base unit)
- Leverage CSS variables for theme switching
- Use `@apply` sparingly - prefer utility classes

### Scalable Architecture Principles
- **Folder Structure**: Feature-based organization over file-type organization
- **Code Splitting**: Dynamic imports for non-critical components
- **Bundle Optimization**: Use Next.js built-in optimization features
- **Performance**: Implement proper image optimization and lazy loading
- **Accessibility**: Follow WCAG guidelines and semantic HTML
- **Internationalization**: Prepare for multi-language support from day one
- **Testing Strategy**: Unit tests for utilities, integration tests for components

### TypeScript Best Practices
- Enable strict mode and use proper type definitions
- Create shared types in `types/` directory
- Use generic types for reusable components
- Implement proper error handling with Result types
- Avoid `any` - use `unknown` when necessary
- Use branded types for domain-specific values

## Code Quality Guidelines
- Run `npm run lint` and `npm run build` before committing
- Use semantic HTML elements for accessibility
- Implement proper loading states and error boundaries
- Follow mobile-first responsive design approach
- Test keyboard navigation and screen reader compatibility
- Optimize Core Web Vitals (CLS, FCP, LCP)

## Performance Optimization Checklist
- Use Next.js Image component for all images
- Implement proper code splitting and dynamic imports
- Leverage React.Suspense for lazy loading
- Monitor bundle size and remove unused dependencies
- Use proper caching strategies (ISR, SSG)
- Implement service worker for offline functionality

## Git Commit Guidelines
- NEVER include "Co-Authored-By: Claude" in commit messages
- Use conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`
- Keep commit messages concise and descriptive
- One logical change per commit