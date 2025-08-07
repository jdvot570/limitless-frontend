# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

## Project Overview
Next.js 15.4.6 React application for Limitless - a health and biomarker testing service. Features complete brand redesign with Limitless.today color scheme, internationalization, comprehensive component library with shadcn/ui, and SEO optimizations.

## Development Commands
- `npm run dev` - Start development server with Turbopack (http://localhost:3000)
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## Project Architecture Overview

### High-Level Architecture
```
limitless-web/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes (en/fr/nl)
│   │   ├── page.tsx       # Landing page
│   │   ├── form/          # Form pages
│   │   ├── auth/          # Authentication pages
│   │   └── layout.tsx     # Locale-specific layout
│   ├── api/               # API routes
│   │   └── auth/          # NextAuth.js endpoints
│   ├── globals.css        # Global styles & design system
│   ├── layout.tsx         # Root layout
│   ├── robots.txt         # SEO robots configuration
│   └── sitemap.ts         # Dynamic sitemap generation
├── components/             # React components
│   ├── ui/                # Atomic design system components
│   ├── sections/          # Page sections (organisms)
│   ├── pages/             # Page-level templates
│   ├── auth/              # Authentication components
│   ├── seo/               # SEO and metadata components
│   └── providers/         # Context providers
├── lib/                   # Utilities and configurations
│   ├── schemas/           # Zod validation schemas
│   └── utils.ts           # Utility functions
├── hooks/                 # Custom React hooks
├── contexts/              # React contexts
├── messages/              # i18n translation files
├── types/                 # TypeScript type definitions
└── middleware.ts          # Next.js middleware for i18n
```

### Technology Stack
- **Framework**: Next.js 15.4.6 with App Router and Server Components
- **Language**: TypeScript with strict configuration
- **Styling**: Tailwind CSS v4 with Limitless.today design system
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Animations**: Framer Motion for scroll effects and micro-interactions
- **Forms**: React Hook Form with Zod schema validation
- **Authentication**: NextAuth.js with Prisma adapter ready
- **Internationalization**: Custom i18n setup with middleware routing
- **Icons**: Lucide React icon library
- **Typography**: Mulish font family (200-900 weights)
- **State Management**: React state + Context (Zustand ready for complex state)

### Design System & Branding
- **Primary**: Orange/amber (#d97706) for CTAs and primary actions
- **Background**: Warm beige (#f7f5f2) main application background
- **Secondary**: Darker beige (#ede8e0) for section backgrounds
- **Accent**: Light teal (#b8d4d9) for highlights and accents
- **Text**: Dark charcoal (#1a1a1a) for primary text content
- **Dark Mode**: Complete dark theme with adjusted color palette
- **Responsive**: Mobile-first design with breakpoint system

### Component Architecture Patterns
**Atomic Design Methodology**:
- **Atoms**: `components/ui/` - Basic UI elements (button, input, badge)
- **Molecules**: Composed UI components (form fields, navigation items)
- **Organisms**: `components/sections/` - Complex UI sections (hero, pricing)
- **Templates**: `components/pages/` - Page-level layout components
- **Pages**: `app/[locale]/` - Route-level pages with data fetching

### Data Flow & State Management
- **Server State**: Next.js Server Components for initial data
- **Client State**: React useState/useReducer for component-level state  
- **Global State**: React Context for theme, user session, i18n
- **Form State**: React Hook Form for complex form management
- **URL State**: Next.js router for navigation and search params
- **Future**: Zustand integration ready for complex client state needs

### Internationalization Architecture
- **Supported Locales**: English (en), French (fr), Dutch (nl)
- **Routing**: `/[locale]/page` structure with automatic detection
- **Messages**: JSON files in `messages/` directory per locale
- **Middleware**: Automatic locale detection and URL rewriting
- **Hooks**: Custom `useTranslation` hook for component-level translations
- **SEO**: Localized metadata and structured data per language

## Development Best Practices

### React/Next.js Development Patterns
- **Server Components First**: Use Server Components by default, Client Components only when needed
- **App Router Optimization**: Leverage proper metadata, loading.tsx, and error.tsx boundary files
- **Data Fetching**: Use React.Suspense for lazy loading and proper error boundaries
- **Component Composition**: Prefer composition over prop drilling, use compound component patterns
- **Custom Hooks**: Extract reusable logic into custom hooks for better code organization
- **Performance**: Use React.memo(), useMemo(), useCallback() judiciously
- **Error Handling**: Implement meaningful error messages and recovery strategies

### State Management Strategy
- **Local State**: React useState/useReducer for component-specific state
- **Global State**: React Context for theme, authentication, internationalization
- **Server State**: Next.js Server Components + React Query/SWR for data fetching
- **Form State**: React Hook Form for complex form validation and submission
- **URL State**: Next.js router for navigation state and search parameters
- **Zustand Integration**: Ready for complex client-side state management when needed

### Component Development Guidelines
- **Atomic Design**: Follow atoms → molecules → organisms → templates → pages pattern
- **Single Responsibility**: Each component should have one clear purpose
- **Composition**: Build complex components by composing simpler ones
- **TypeScript Interfaces**: Define proper prop types and component contracts
- **Error Boundaries**: Wrap components with proper error handling
- **Accessibility**: Follow WCAG guidelines and semantic HTML practices

### shadcn/ui Integration Patterns
- **Base Components**: Always use shadcn/ui components as foundation
- **Composition Over Modification**: Extend functionality through composition
- **Styling**: Use `cn()` utility for conditional and dynamic styling
- **Accessibility**: Leverage Radix UI primitives for keyboard navigation and screen readers
- **Compound Components**: Create complex UI patterns with proper component relationships
- **Variant System**: Use class-variance-authority for component variants

### Tailwind CSS Architecture
- **Utility-First**: Prefer utility classes over custom CSS
- **Design System**: Use CSS variables and design tokens for consistency
- **Responsive Design**: Mobile-first approach with proper breakpoints
- **Theme Integration**: Leverage CSS variables for dark/light mode switching
- **Component Classes**: Create semantic classes in globals.css for brand-specific styles
- **Performance**: Purge unused styles and optimize for production builds

### Scalability & Performance
- **Code Splitting**: Dynamic imports for non-critical components and pages
- **Bundle Analysis**: Regular monitoring of bundle size and dependencies
- **Image Optimization**: Next.js Image component with proper sizing and formats
- **Caching**: Implement proper ISR, SSG, and browser caching strategies
- **Core Web Vitals**: Optimize for LCP, FID, and CLS metrics
- **Progressive Enhancement**: Ensure functionality works without JavaScript when possible

### TypeScript Development Standards
- **Strict Configuration**: Enable strict mode and avoid `any` types
- **Type Definitions**: Create shared interfaces in `types/` directory
- **Generic Components**: Use proper generic types for reusable components
- **Error Handling**: Implement Result<T, E> pattern for async operations
- **Branded Types**: Use branded types for domain-specific values (UserId, Email)
- **Utility Types**: Leverage TypeScript utility types (Omit, Pick, Partial)

## Quality Assurance Checklist

### Pre-Commit Requirements
- Run `npm run lint` to check code quality
- Run `npm run build` to ensure production build works
- Test responsive design across breakpoints (mobile/tablet/desktop)
- Verify keyboard navigation and screen reader compatibility
- Check Core Web Vitals performance metrics
- Validate HTML semantics and accessibility standards

### Performance Optimization
- Use Next.js Image component with proper optimization
- Implement code splitting with dynamic imports
- Leverage React.Suspense for progressive loading
- Monitor and optimize bundle size regularly
- Use appropriate caching strategies (ISR, SSG, client-side)
- Implement proper error boundaries and loading states

### SEO & Accessibility Standards
- Include proper meta tags and structured data
- Use semantic HTML elements and ARIA labels
- Ensure minimum contrast ratios and font sizes
- Test with screen readers and keyboard navigation
- Implement proper heading hierarchy (h1-h6)
- Add alt text for images and proper form labels

## Git Workflow Standards
- **Conventional Commits**: Use `feat:`, `fix:`, `refactor:`, `docs:`, `style:`, `test:`
- **Commit Scope**: One logical change per commit with clear descriptions
- **Branch Naming**: Use descriptive branch names (feature/auth-system, fix/navigation-bug)
- **Pull Requests**: Include description, testing notes, and breaking changes
- **IMPORTANT**: Never include "Co-Authored-By: Claude" in commit messages