# Overview

This is a comprehensive email template builder application that provides drag-and-drop functionality for creating professional email templates. The system supports both regular HTML emails and AMP (Accelerated Mobile Pages) email formats, with features for template management, merge fields, device preview, and export capabilities.

The application follows a full-stack architecture with a React frontend and Express backend, utilizing PostgreSQL for data persistence and Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.
Project Goal: Build a complete Stripo-like email editor with ALL premium features including:
- Real-time collaboration and co-editing
- Advanced interactive components (AMP support)
- Template library with 1600+ professional templates
- Custom fonts and brand kit generator
- Advanced testing and preview across 90+ email clients
- Team management with role-based permissions
- Version history and revision tracking
- Smart blocks and module library
- Stock image integration
- Advanced export options and ESP integrations

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based architecture using functional components and hooks
- **State Management**: Custom hooks pattern with `useEmailEditor` providing centralized state management for email components and templates
- **UI Framework**: Shadcn/ui components with Radix UI primitives for consistent, accessible design
- **Styling**: Tailwind CSS with CSS custom properties for theming support
- **Drag & Drop**: React DnD library for intuitive component placement and reordering
- **Routing**: Wouter for lightweight client-side routing
- **Build System**: Vite for fast development and optimized production builds

## Backend Architecture
- **Express.js Server**: RESTful API with middleware for logging, error handling, and request processing
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Storage Pattern**: Repository pattern implementation with `IStorage` interface for data access abstraction
- **Development Integration**: Vite development server integration for seamless full-stack development

## Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless connection
- **Schema Design**: 
  - Users table for authentication and user management
  - Templates table storing email template metadata and JSON content structure
  - Merge fields table for dynamic content placeholders
  - Email exports table for tracking generated email outputs
- **ORM**: Drizzle ORM with schema validation using Zod for type safety

## Email Template System
- **Component-Based Design**: Modular email components (text, image, button, spacer, divider, columns, etc.)
- **AMP Support**: Dedicated components for AMP email features (accordion, forms, timers, carousels)
- **Device Preview**: Multi-device preview system with responsive design testing
- **Export Formats**: Support for HTML and AMP email generation with proper validation

## Authentication and Authorization
- **Current State**: Uses demo user ID for development purposes
- **Architecture Ready**: User-based data isolation with userId references across all data models
- **Session Management**: PostgreSQL session store configured via connect-pg-simple

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support for real-time connections
- **Connection Pooling**: @neondatabase/serverless for efficient database connection management

## UI and Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives for all interactive components
- **Tailwind CSS**: Utility-first CSS framework with custom design system configuration
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **React Hook Form**: Form validation and management with Zod schema validation

## Development and Build Tools
- **Vite**: Fast build tool with HMR, TypeScript support, and development server integration
- **TypeScript**: Static type checking with strict configuration
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins and runtime error handling

## Email and Validation
- **AMP Email Validation**: Client-side AMP email validation utilities
- **Date Functions**: date-fns library for date manipulation and formatting
- **React Query**: Data fetching and caching layer with optimistic updates for template management

## Drag and Drop
- **React DnD**: HTML5 drag and drop backend for component placement and reordering functionality
- **Embla Carousel**: Touch-friendly carousel component for image galleries and content rotation