---
description: Repository Information Overview
alwaysApply: true
---

# Messaging App with Sendbird Information

## Summary
A real-time messaging application built with Next.js, Sendbird UIKit, and PostgreSQL. This application provides a complete chat solution with user profile management and database persistence.

## Structure
- **src/app**: Next.js app router structure with main page and API routes
- **src/components**: React components including Sendbird chat implementations
- **src/hooks**: Custom hooks for Sendbird event handling
- **src/lib**: Database utilities and connection setup
- **src/utils**: Validation utilities for user input
- **src/styles**: CSS files for styling Sendbird components

## Language & Runtime
**Language**: TypeScript
**Version**: ES2017 target
**Framework**: Next.js 15.5.3
**React**: 19.1.0
**Build System**: Next.js with Turbopack
**Package Manager**: npm

## Dependencies
**Main Dependencies**:
- @sendbird/chat: ^4.19.9
- @sendbird/uikit-react: ^3.14.0
- next: 15.5.3
- react: 19.1.0
- pg: ^8.16.3 (PostgreSQL client)

**Development Dependencies**:
- typescript: ^5
- eslint: ^9
- tailwindcss: ^4
- @types/react: ^19
- @types/pg: ^8.15.5

## Build & Installation
```bash
npm install
npm run dev     # Development with Turbopack
npm run build   # Production build with Turbopack
npm run start   # Start production server
```

## Database
**Type**: PostgreSQL
**Connection**: Node.js pg client
**Schema**:
- users: Stores user profiles with IDs, nicknames, and profile URLs
- channels: Stores chat channels with references to users
- Includes triggers for automatic timestamp updates

## Environment Configuration
**Frontend (.env.local)**:
- NEXT_PUBLIC_SENDBIRD_APP_ID: Sendbird application identifier
- NEXT_PUBLIC_SENDBIRD_USER_ID: Default user ID for auto-login

**Backend (.env)**:
- DB_HOST, DB_USER, DB_PASSWORD, DB_PORT, DB_NAME: PostgreSQL connection
- SENDBIRD_APP_ID: Sendbird application identifier for server-side operations

## Application Architecture
**Component Hierarchy**:
- Page (src/app/page.tsx)
  - UltraMinimalChat (dynamically imported with SSR disabled)
    - SendbirdProvider (provides Sendbird context)
      - SendbirdApp (Sendbird UI components)

**Key Features**:
- Real-time messaging with Sendbird UIKit
- Database synchronization for users and channels
- SSR-safe implementation with dynamic imports
- Auto-configuration with environment variables
- Profile management with validation

## API Endpoints
**Users**:
- POST /api/users: Create a new user in the database
- PATCH /api/users/[userId]: Update user information

**Channels**:
- POST /api/channels: Create a new channel in the database
- GET /api/channels?userId=string: Get all channels for a specific user

**Database**:
- POST /api/init-db: Initialize database tables (auto-called on startup)