# Connextday.com - Xiaohongshu Marketing Platform

## Overview

Connextday.com is a bilingual (Thai/English) landing page for a marketing service that helps Thai hotels reach Chinese travelers through Xiaohongshu (Little Red Book) social media platform. The application is a single-page marketing website built with React, featuring modern UI components, scroll animations, and a focus on converting hotel businesses into customers. The service emphasizes authentic Chinese content creation managed by a real Chinese team, targeting the pain points of Thai hotels struggling to enter the Chinese tourism market.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for data fetching and state management
- Framer Motion for scroll-based animations and transitions

**UI Framework:**
- Shadcn UI components with Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- "New York" style variant from Shadcn with customized color scheme
- Custom CSS variables for theming (primary red accent color reflecting Chinese cultural elements)

**Component Architecture:**
- Atomic design pattern with reusable UI components in `/client/src/components/ui/`
- Custom `ScrollReveal` component wrapping Framer Motion for intersection-based animations
- Centralized data management in `/client/src/lib/data.ts` for packages, addons, and content
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**Design System:**
- Bilingual content support (Thai primary, English secondary) throughout all components
- Custom Tailwind configuration with extended border radius and color scales
- Typography: Google Fonts (Noto Sans Thai, Inter, Poppins) loaded via CDN
- Spacing system based on Tailwind's default scale (4px increments)
- Responsive design with mobile-first breakpoints

**Rationale:** React with TypeScript provides a robust foundation for building maintainable UI components. Vite offers superior development experience compared to webpack-based tools. Shadcn UI was chosen over component libraries like Material-UI or Ant Design because it provides ownership of components (copied into project) rather than dependencies, allowing full customization while maintaining accessibility standards through Radix UI primitives. Framer Motion handles complex scroll animations declaratively.

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for the Node.js server
- Custom middleware for request logging with response capture
- Vite middleware integration for development with SSR capabilities
- Static file serving for production builds

**Build Process:**
- Client: Vite bundles React application into `/dist/public/`
- Server: esbuild bundles Express server into `/dist/` as ESM modules
- Development mode uses Vite's middleware mode for integrated dev server
- Production mode serves pre-built static files

**API Structure:**
- Routes registered through `/server/routes.ts` with `/api` prefix convention
- Currently minimal backend logic as this is primarily a static landing page
- Storage interface defined but using in-memory implementation (MemStorage)

**Rationale:** Express provides a minimal, flexible foundation that can scale from static serving to full API endpoints as needed. The separation of client and server builds allows independent optimization. ESM modules ensure modern JavaScript features. The middleware architecture enables easy addition of authentication, rate limiting, or other cross-cutting concerns in the future.

### Data Layer

**Schema Definition:**
- Zod schemas in `/shared/schema.ts` for runtime type validation
- TypeScript types inferred from Zod schemas ensure type safety across client/server boundary
- Schema includes: Package, Addon, and PortfolioItem types

**Current Data Storage:**
- Static data exported from `/client/src/lib/data.ts`
- In-memory storage implementation (`MemStorage`) in `/server/storage.ts`
- Storage interface (`IStorage`) defines CRUD contract for future database integration

**Database Configuration:**
- Drizzle ORM configured with PostgreSQL dialect
- Schema file location: `/shared/schema.ts`
- Migrations output to `/migrations/` directory
- Environment variable `DATABASE_URL` required for database connection

**Rationale:** Starting with static data allows rapid iteration on content and design. The storage interface provides abstraction that enables switching to a database without refactoring application logic. Drizzle ORM was chosen for its TypeScript-first approach and ability to generate type-safe queries. PostgreSQL offers robust ACID compliance and JSON support for future features like dynamic content management or user submissions.

**Alternatives Considered:**
- Prisma ORM: More opinionated with better migration tooling, but Drizzle offers lighter weight and better raw SQL support
- MongoDB: Would fit the document-oriented package/addon data, but PostgreSQL provides better query capabilities for potential analytics features

### External Dependencies

**UI and Styling:**
- Radix UI component primitives (@radix-ui/* packages) - Accessible unstyled components
- Tailwind CSS with PostCSS - Utility-first CSS framework
- class-variance-authority & clsx - Dynamic className composition
- Framer Motion - Animation library for scroll effects
- Lucide React & React Icons - Icon libraries (Lucide for UI, React Icons for brand icons like Xiaohongshu)

**Data Management:**
- TanStack Query v5 - Server state management with caching
- React Hook Form with Zod resolvers - Form validation (infrastructure ready for contact forms)
- date-fns - Date manipulation utilities

**Development Tools:**
- Vite with React plugin - Build tool and dev server
- TypeScript - Type safety across the stack
- ESBuild - Fast JavaScript bundler for server code
- Replit-specific plugins for dev experience (runtime error modal, cartographer, dev banner)

**Third-Party Services (Configured but Not Active):**
- Neon Database (@neondatabase/serverless) - Serverless PostgreSQL connection
- Drizzle ORM - Database toolkit and query builder

**Font Loading:**
- Google Fonts CDN for Noto Sans Thai, Inter, and Poppins families
- Preconnect optimization for faster font loading

**Rationale:** The dependency stack prioritizes developer experience, performance, and future flexibility. Radix UI provides accessibility guarantees while allowing complete visual customization. TanStack Query is industry-standard for data fetching with built-in caching. The Neon serverless database is configured to enable quick transition from static to dynamic content when business requirements evolve (e.g., storing contact form submissions, analytics, or user accounts).