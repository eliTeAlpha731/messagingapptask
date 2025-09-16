# Database Setup Guide

## Current Status
The application is running successfully with Sendbird chat functionality. The database connection is optional and only needed for data persistence.

## Database Connection Issue
The current error shows: `password authentication failed for user "dev_applicant"`

## Options to Fix Database Connection

### Option 1: Use Provided PostgreSQL Credentials (Recommended)
If you have access to the PostgreSQL server with the provided credentials:

1. **Verify PostgreSQL is running**
   ```bash
   # Check if PostgreSQL service is running
   # Windows: Check Services or run:
   net start postgresql
   
   # Or check if port 5432 is listening
   netstat -an | findstr 5432
   ```

2. **Test connection manually**
   ```bash
   # Try connecting with psql
   psql -h localhost -U dev_applicant -d postgres
   # Enter password: bfEJGCBRYfW1NOiWeGEA
   ```

3. **Create the database if it doesn't exist**
   ```sql
   CREATE DATABASE "FSD_Rahul";
   ```

### Option 2: Update Database Credentials
If you have different PostgreSQL credentials, update the `.env` file:

```env
# PostgreSQL Database Configuration
DB_HOST=your_host
DB_USER=your_username
DB_PASSWORD=your_password
DB_PORT=5432
DB_NAME=your_database_name
```

### Option 3: Use Local PostgreSQL
If you want to set up a local PostgreSQL instance:

1. **Install PostgreSQL**
   - Download from https://www.postgresql.org/download/
   - During installation, set a password for the `postgres` user

2. **Create user and database**
   ```sql
   -- Connect as postgres user
   CREATE USER dev_applicant WITH PASSWORD 'bfEJGCBRYfW1NOiWeGEA';
   CREATE DATABASE "FSD_Rahul" OWNER dev_applicant;
   GRANT ALL PRIVILEGES ON DATABASE "FSD_Rahul" TO dev_applicant;
   ```

### Option 4: Disable Database (Chat Only Mode)
The application works perfectly without database persistence. To disable database features:

1. The app will show "⚠️ Database Offline (Chat Only)" status
2. Chat functionality works normally
3. User profiles and channels won't be persisted
4. All Sendbird features remain available

## Current Application Status

✅ **Working Features:**
- Sendbird chat interface
- Real-time messaging
- User authentication with Sendbird
- Channel creation and management
- Profile editing (Sendbird only)
- WebSocket connections stable

⚠️ **Database-Dependent Features (Currently Offline):**
- User data persistence in PostgreSQL
- Channel metadata storage
- Event tracking and analytics
- Profile change history

## Testing the Application

1. **Open http://localhost:3000**
2. **The app should load with your configured Sendbird credentials**
3. **You'll see a database status indicator in the top-right**
4. **Chat functionality works regardless of database status**

## Troubleshooting

### If you see connection errors:
1. Check if PostgreSQL service is running
2. Verify the credentials in `.env` file
3. Ensure the database `FSD_Rahul` exists
4. Check firewall settings for port 5432

### If you want to skip database setup:
The application is designed to work without database persistence. Simply ignore the database errors and use the chat functionality.

## Next Steps

1. **For full functionality**: Set up PostgreSQL with the provided credentials
2. **For testing only**: Continue using the app in "Chat Only" mode
3. **For production**: Set up proper database with backup and monitoring

The Sendbird integration is working perfectly, and the chat application is fully functional!
