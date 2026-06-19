# IGM Malerei - Company Website

## Overview

This is a professional company website for IGM Malerei, a painting and renovation service based in Vienna, Austria. The application is built as a full-stack web application using React for the frontend and Express.js for the backend, with a contact form submission system.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom brand colors (red/black theme)
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Cloud Database**: Neon Database (serverless PostgreSQL)
- **Validation**: Zod schemas for API request/response validation
- **Session Storage**: In-memory storage with optional PostgreSQL session store

### Build and Development
- **Bundler**: Vite for frontend, esbuild for backend production builds
- **Development**: Hot module replacement via Vite dev server
- **TypeScript**: Strict type checking across the entire codebase
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## Key Components

### Database Schema
- **Users Table**: Basic user management (id, username, password)
- **Contact Submissions Table**: Stores contact form submissions with fields for name, email, phone, service type, and message
- **Migrations**: Managed via Drizzle Kit with PostgreSQL dialect

### API Endpoints
- `POST /api/contact` - Submit contact form (with Zod validation)
- `GET /api/contact` - Retrieve all contact submissions (admin endpoint)

### Frontend Pages and Components
- **Home Page**: Complete landing page with multiple sections
- **Header**: Fixed navigation with mobile responsive menu
- **Hero Section**: Main banner with call-to-action buttons
- **Services Section**: Four main service categories (Malerei, Anstrich, Fassaden & Sanierung, Brand- & Wasserschaden)
- **About Section**: Company information with feature highlights
- **Testimonials**: Customer reviews and ratings
- **Gallery**: Project showcase with responsive image grid
- **Contact Form**: Validated contact submission with toast notifications
- **Footer**: Company information and social links

### Styling System
- **Design System**: Custom CSS variables for consistent theming
- **Brand Colors**: Primary red (#DC2626), black, and charcoal
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Library**: Full shadcn/ui component suite

## Data Flow

1. **Contact Form Submission**:
   - User fills out contact form on frontend
   - Form data validated using react-hook-form and Zod schemas
   - Data sent to `/api/contact` endpoint via TanStack Query mutation
   - Backend validates with shared Zod schema and stores in database
   - Success/error feedback via toast notifications

2. **Static Content**:
   - All content is statically rendered with smooth scrolling navigation
   - Images served from attached assets and external CDN (Unsplash)
   - Responsive design adapts to different screen sizes

3. **Development Workflow**:
   - Vite dev server proxies API requests to Express backend
   - Hot reloading for both frontend and backend code changes
   - TypeScript compilation with shared types between client/server

## External Dependencies

### Core Runtime
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe database ORM
- **express**: Web application framework
- **react**: UI library with hooks
- **@tanstack/react-query**: Server state management

### UI and Styling
- **@radix-ui/***: Accessible component primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library

### Development Tools
- **vite**: Build tool and dev server
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **wouter**: Lightweight routing

### Form Handling
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library

## Deployment Strategy

### Development Environment
- Runs on Replit with automatic environment setup
- Vite dev server with HMR for frontend development
- Express server with file watching for backend changes
- Database migrations via `npm run db:push`

### Production Build
- Frontend: Vite builds optimized static assets to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- Database: Automatic connection to Neon PostgreSQL via DATABASE_URL
- Deployment: Single process serving both static files and API

### Environment Configuration
- **DATABASE_URL**: Required for PostgreSQL connection
- **NODE_ENV**: Controls development vs production behavior
- **REPL_ID**: Enables Replit-specific development tools

## Changelog

- June 29, 2025. Initial setup
- June 29, 2025. Updated header and footer to remove "IGM MALEREI" text, keeping only logo
- June 29, 2025. Removed gallery section ("Unsere Projekte") from website
- June 29, 2025. Added legal pages (Datenschutz, Impressum, AGB) with proper routing
- June 29, 2025. Optimized header and mobile menu design for better user experience
- June 29, 2025. Added comprehensive SEO optimization with targeted keywords and structured data
- June 29, 2025. Added Google Reviews and Herold reviews integration for social proof

## User Preferences

Preferred communication style: Simple, everyday language.