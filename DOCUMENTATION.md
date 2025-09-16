# Messaging App - Technical Documentation

## Architecture Overview

This messaging application follows a modern full-stack architecture:

- **Frontend**: Next.js with React and TypeScript
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **Real-time Chat**: Sendbird UIKit
- **Styling**: Tailwind CSS

## Component Architecture

### Core Components

#### SendbirdChat (`/src/components/SendbirdChat.tsx`)
- Main chat interface component
- Integrates Sendbird UIKit
- Handles database initialization
- Manages event handlers through custom hook

#### ProfileEditModal (`/src/components/ProfileEditModal.tsx`)
- Modal for editing user profile
- Validates user input
- Updates both Sendbird and database
- Provides real-time feedback

#### CustomChannelList (`/src/components/CustomChannelList.tsx`)
- Custom channel list with profile edit trigger
- Extends Sendbird's default channel list
- Provides access to profile editing

### Custom Hooks

#### useSendbirdEvents (`/src/hooks/useSendbirdEvents.ts`)
- Manages Sendbird event handlers
- Synchronizes events with backend APIs
- Handles user creation, updates, and channel creation

## Database Design

### Tables

#### Users Table
- Stores user information from Sendbird
- Tracks profile changes
- Implements soft delete pattern
- Auto-updates timestamps

#### Channels Table
- Stores channel metadata
- Tracks 1-1 channel relationships
- Maintains message counts
- Links to user creators

### Relationships
- Channels reference users through foreign keys
- One-to-many relationship between users and channels
- Supports 1-1 channel tracking with chatmate_id

## API Design

### RESTful Endpoints

#### User Management
- `POST /api/users` - Create user
- `PATCH /api/users/[userId]` - Update user

#### Channel Management
- `POST /api/channels` - Create channel
- `GET /api/channels` - List user channels

#### System
- `POST /api/init-db` - Initialize database

### Error Handling
- Consistent error response format
- Input validation with detailed messages
- Database error handling
- Connection failure recovery

## Validation System

### Input Validation (`/src/utils/validation.ts`)

#### Nickname Validation
- Required field validation
- Length constraints (1-30 characters)
- Character restrictions
- Sanitization for security

#### Profile URL Validation
- Optional field handling
- URL format validation
- Image extension checking
- Protocol validation (HTTP/HTTPS)

#### User ID Validation
- Format validation
- Length constraints
- Character set restrictions

## Event Handling

### Sendbird Event Synchronization

#### User Events
- User creation → Database user creation
- User updates → Database user updates
- Connection state changes

#### Channel Events
- Channel creation → Database channel creation
- User joins → Channel metadata updates
- Channel changes → Database synchronization

### Event Flow
1. Sendbird event occurs
2. Event handler captures event data
3. API call made to backend
4. Database updated with event information
5. Error handling and logging

## Security Considerations

### Input Sanitization
- All user inputs are validated
- XSS prevention through character filtering
- SQL injection prevention through parameterized queries

### Database Security
- Environment variable protection
- Connection pooling
- Prepared statements

### API Security
- Input validation on all endpoints
- Error message sanitization
- Rate limiting considerations (future enhancement)

## Performance Optimizations

### Database
- Connection pooling with pg
- Indexed primary keys
- Efficient query patterns
- Soft delete implementation

### Frontend
- React component optimization
- Event handler cleanup
- Lazy loading considerations
- Efficient re-renders

## Error Handling Strategy

### Frontend Error Handling
- User-friendly error messages
- Form validation feedback
- Connection error recovery
- Loading states

### Backend Error Handling
- Structured error responses
- Database error catching
- Validation error formatting
- Logging for debugging

## Testing Strategy

### Manual Testing Checklist
- [ ] User creation on first visit
- [ ] Profile update functionality
- [ ] Channel creation and persistence
- [ ] Database synchronization
- [ ] Input validation
- [ ] Error handling

### Automated Testing (Future Enhancement)
- Unit tests for validation functions
- Integration tests for API endpoints
- Component testing for React components
- End-to-end testing for user flows

## Deployment Considerations

### Environment Configuration
- Separate development and production configs
- Secure environment variable management
- Database connection security

### Database Setup
- Migration scripts for table creation
- Backup and recovery procedures
- Performance monitoring

### Monitoring and Logging
- Application error logging
- Database performance monitoring
- User activity tracking
- System health checks

## Future Enhancements

### Authentication
- User authentication system
- JWT token management
- Role-based access control

### File Upload
- Profile image file upload
- Image processing and storage
- CDN integration

### Advanced Features
- Message search functionality
- Push notifications
- Multi-language support
- Advanced user management

## Troubleshooting Guide

### Common Issues

#### Database Connection Failures
- Check PostgreSQL service status
- Verify connection credentials
- Test database connectivity

#### Sendbird Integration Issues
- Verify App ID configuration
- Check Sendbird service status
- Validate user ID format

#### Build and Runtime Errors
- Check TypeScript compilation
- Verify dependency versions
- Review environment variables

### Debug Tools
- Browser developer tools
- Database query logs
- Application console logs
- Network request monitoring

## Code Quality Standards

### TypeScript Usage
- Strict type checking
- Interface definitions
- Type safety enforcement

### Code Organization
- Modular component structure
- Separation of concerns
- Reusable utility functions
- Clear naming conventions

### Documentation
- Inline code comments
- API documentation
- Component prop documentation
- README maintenance
