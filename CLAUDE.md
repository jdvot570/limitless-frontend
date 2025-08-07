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
- Use `@/*` imports for all local modules
- Add `"use client"` only for components with interactivity/animations
- Follow TypeScript strict mode - no `any` types
- Use Tailwind classes, avoid custom CSS unless necessary
- Animations use `viewport={{ once: true }}` to prevent repeated triggers
- Follow existing component patterns and naming conventions
- Prefer composition over complex prop drilling
- Keep components focused on single responsibility

## Code Quality Guidelines
- Run `npm run lint` before committing
- Use semantic HTML elements for accessibility
- Implement proper error boundaries and loading states
- Optimize images and use Next.js Image component
- Follow Limitless brand colors and design system
- Test responsive design on mobile/tablet/desktop

## Git Commit Guidelines
- NEVER include "Co-Authored-By: Claude" in commit messages
- Use conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`
- Keep commit messages concise and descriptive
- One logical change per commit