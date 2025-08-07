# Limitless Web

Modern health and biomarker testing platform built with Next.js 15.4.6, featuring complete brand redesign, internationalization, and performance optimizations.

## 🚀 Features

- **Modern Design System** - Limitless.today brand colors with dark mode support
- **Internationalization** - Support for English, French, and Dutch
- **Component Library** - shadcn/ui components built on Radix UI
- **Authentication** - NextAuth.js with Prisma adapter
- **SEO Optimized** - Structured data, OpenGraph, and performance optimization
- **Responsive Design** - Mobile-first approach with Framer Motion animations

## 🛠 Tech Stack

- **Framework**: Next.js 15.4.6 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Auth**: NextAuth.js
- **Typography**: Mulish font family
- **Icons**: Lucide React

## 🏃‍♂️ Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
app/
├── [locale]/           # Internationalized routes (en, fr, nl)
├── api/auth/          # NextAuth.js configuration
└── globals.css        # Limitless brand styles

components/
├── ui/                # shadcn/ui components
├── sections/          # Page sections (hero, pricing, etc.)
├── auth/              # Authentication components
└── seo/               # SEO components

messages/              # i18n translations
lib/                   # Utilities and schemas
hooks/                 # Custom hooks
```

## 🎨 Design System

The application uses the Limitless.today brand colors:
- Primary: Orange/amber (#d97706)
- Background: Warm beige (#f7f5f2)
- Accent: Light teal (#b8d4d9)
- Text: Dark charcoal (#1a1a1a)

## 🌐 Internationalization

Supported locales: `en`, `fr`, `nl`
- Routes: `/{locale}/page`
- Messages: `messages/{locale}.json`
- Automatic locale detection via middleware

## 📈 Performance Features

- Turbopack development server
- Image optimization with Next.js Image
- Security headers configuration
- Automatic compression
- SEO metadata and structured data
