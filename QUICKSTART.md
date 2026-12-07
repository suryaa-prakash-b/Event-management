# 🚀 Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Installation & Setup

### Option 1: Automatic Setup (Windows)
1. Double-click `install.bat` to install all dependencies
2. Start MongoDB service
3. Double-click `start-backend.bat` (runs on port 5000)
4. Double-click `start-frontend.bat` (runs on port 5173)

### Option 2: Manual Setup
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../college_event
npm install

# Add sample data
cd ../backend
npm run seed

# Start backend (Terminal 1)
npm run dev

# Start frontend (Terminal 2)
cd ../college_event
npm run dev
```

## Test Accounts

### Admin Login
- Email: `admin@college.edu`
- Password: `admin123`

### Student Login
- Email: `john@college.edu`
- Password: `student123`

## URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Features to Test
1. **Login/Register** - Try both admin and student accounts
2. **Browse Events** - Filter by categories
3. **Event Registration** - Register for events and see seat count decrease
4. **Student Dashboard** - View registered events
5. **Admin Dashboard** - Create events, view registrations

## Project Flow
1. Login → Redirects based on role
2. Students: Browse → Register → Dashboard
3. Admins: Create Events → Manage → View Stats

## Troubleshooting
- Ensure MongoDB is running
- Check if ports 5000 and 5173 are free
- Run `npm run seed` if no events show up