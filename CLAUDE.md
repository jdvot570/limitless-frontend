# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
This is a Next.js 15.4.6 React application for Limitless, a health and biomarker testing service. The frontend is located in the `limitless-web/` directory and built using modern React patterns with TypeScript, Tailwind CSS, and Framer Motion animations.

## Development Commands
Navigate to the `limitless-web/` directory first, then use these commands:

- `npm run dev` - Start development server with Turbopack (opens at http://localhost:3000)
- `npm run build` - Build production version
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## Architecture & Code Structure

### Component Architecture
The application follows a component-driven architecture with these key patterns:

- **UI Components**: Located in `components/ui/` - Radix UI components with Tailwind styling (button, card, badge, separator, navigation-menu)
- **Feature Components**: Located in `components/` - Business logic components (navigation, scroll-effects, animated-card)
- **Page Components**: App Router structure in `app/` directory

### Key Technologies
- **Framework**: Next.js 15.4.6 with App Router
- **Styling**: Tailwind CSS v4 with custom utilities
- **Animations**: Framer Motion for scroll effects, parallax, and interactions
- **UI Library**: Radix UI primitives for accessible components
- **Icons**: Lucide React icon library
- **TypeScript**: Strict configuration enabled

### Animation System
The application uses a sophisticated animation system built with Framer Motion:

- **Scroll Effects**: `FadeInOnScroll`, `StaggerContainer`, `StaggerItem` components in `scroll-effects.tsx`
- **Hover Effects**: `HoverScale` component for interactive elements
- **Parallax**: `ParallaxSection` for depth effects
- **Stagger Animations**: Used throughout for sequential element reveals

### Navigation Structure
- **Main Navigation**: Dropdown menus for Features, How it Works, Pricing, About
- **Single Page Application**: Uses anchor links for navigation (`#pricing`, `#how-it-works`, etc.)
- **Mobile Responsive**: Navigation adapts for different screen sizes

### Component Patterns
- Components use TypeScript interfaces for props
- Framer Motion variants for consistent animations
- Tailwind utilities with semantic color system (slate, blue, purple gradients)
- Responsive design patterns with mobile-first approach

### Styling Conventions
- Uses Tailwind CSS with custom color scheme (blue-600, purple-600 gradients)
- Dark mode support with `dark:` prefixes
- Consistent spacing and typography scale
- Card-based layouts with hover effects and shadows

## Important Notes
- The project uses `@/*` path mapping for imports
- All animations use `viewport={{ once: true }}` to prevent repeated triggers
- Components are client-side rendered where animations are needed (`"use client"`)
- The application is single-page with anchor navigation for sections