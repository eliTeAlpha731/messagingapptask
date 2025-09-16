# Quick Setup Guide

## Prerequisites Checklist

Before running the application, ensure you have:

- [ ] Node.js 18+ installed
- [ ] PostgreSQL database running
- [ ] Sendbird account with App ID
- [ ] Database named `FSD_<your_surname>` created

## Step-by-Step Setup

### 1. Environment Configuration

**Create `.env.local` file:**
```bash
# Copy the template
cp .env.local.example .env.local

# Edit with your values
NEXT_PUBLIC_SENDBIRD_APP_ID=your_actual_sendbird_app_id
NEXT_PUBLIC_SENDBIRD_USER_ID=your_test_user_id
```

**Create `.env` file:**
```bash
# Copy the template  
cp .env.example .env

# Edit with your database info
DB_HOST=localhost
DB_USER=dev_applicant
DB_PASSWORD=bfEJGCBRYfW1NOiWeGEA
DB_PORT=5432
DB_NAME=FSD_yoursurname  # Replace 'yoursurname' with your actual surname
SENDBIRD_APP_ID=your_actual_sendbird_app_id
```

### 2. Database Setup

**Option A: Using PostgreSQL CLI**
```bash
# Connect to PostgreSQL
psql -h localhost -U dev_applicant -d postgres

# Create database
CREATE DATABASE "FSD_yoursurname";

# Exit
\q
```

**Option B: Using pgAdmin or other GUI tools**
- Connect with the provided credentials
- Create database named `FSD_<your_surname>`

### 3. Install and Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. First Run

1. Open http://localhost:3000
2. Enter your Sendbird App ID and a test User ID
3. The app will automatically:
   - Initialize database tables
   - Create your user in the database
   - Connect to Sendbird

## Testing the Application

### Test User Creation
1. Use a new User ID you haven't used before
2. Check your database to confirm user was created:
   ```sql
   SELECT * FROM users WHERE user_id = 'your_test_user_id';
   ```

### Test Profile Updates
1. Click "Edit Profile" in the channel list header
2. Update nickname and/or profile image URL
3. Verify changes in both Sendbird UI and database

### Test Channel Creation
1. Create a new 1-1 channel through Sendbird UI
2. Check database for channel record:
   ```sql
   SELECT * FROM channels WHERE created_by = 'your_test_user_id';
   ```

## Troubleshooting

### Database Connection Issues
```bash
# Test database connection
psql -h localhost -U dev_applicant -d FSD_yoursurname -c "SELECT 1;"
```

### Sendbird Issues
- Verify App ID in Sendbird dashboard
- Check User ID format (alphanumeric, dots, underscores, hyphens only)
- Ensure Sendbird service is active

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for TypeScript errors
npm run build
```

## Production Deployment

### Environment Variables
- Use secure environment variable management
- Never commit actual credentials to version control
- Use different App IDs for development and production

### Database
- Use connection pooling in production
- Set up database backups
- Monitor database performance

### Security
- Implement proper authentication
- Use HTTPS in production
- Validate all inputs server-side

## Support

If you encounter issues:

1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure database is accessible
4. Check Sendbird dashboard for service status
5. Review the DOCUMENTATION.md for detailed technical information

## File Structure Reference

```
messaging-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── channels/route.ts
│   │   │   ├── users/route.ts
│   │   │   ├── users/[userId]/route.ts
│   │   │   └── init-db/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── SendbirdChat.tsx
│   │   ├── ProfileEditModal.tsx
│   │   └── CustomChannelList.tsx
│   ├── hooks/
│   │   └── useSendbirdEvents.ts
│   ├── lib/
│   │   └── db.ts
│   └── utils/
│       └── validation.ts
├── .env                    # Backend environment variables
├── .env.local             # Frontend environment variables
├── README.md              # Main documentation
├── DOCUMENTATION.md       # Technical documentation
└── SETUP_GUIDE.md        # This file
```
