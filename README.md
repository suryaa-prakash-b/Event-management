# College Event Management System - MERN Stack

A complete college event management system built with MongoDB, Express.js, React, and Node.js.

## Features

### Authentication
- Student and Admin login/register
- JWT-based authentication
- Role-based access control

### Student Features
- Browse events by category (Hackathons, Paper Presentation, Cultural Events, Workshops)
- View event details with real-time seat availability
- Register for events (with seat validation)
- Personal dashboard showing registered events
- Prevent duplicate registrations

### Admin Features
- Create, update, and delete events
- View all events with registration statistics
- View registered students for each event
- Real-time seat management

### Event Management
- Event categories: Hackathon, Paper Presentation, Cultural Event, Workshop
- Department-wise events (CSE, AI&DS, ECE, EEE, MECH, CIVIL)
- Real-time seat tracking (Total, Registered, Remaining)
- Faculty coordinator assignment

## Project Structure

```
mern-stack-project/
├── backend/                 # Node.js + Express backend
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── events.js
│   │   └── registrations.js
│   ├── middleware/         # Authentication middleware
│   │   └── auth.js
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env
└── college_event/          # React frontend
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── EventsList.jsx
    │   │   ├── EventDetails.jsx
    │   │   ├── StudentDashboard.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── context/        # React context
    │   │   └── AuthContext.jsx
    │   ├── services/       # API services
    │   │   └── api.js
    │   └── App.jsx
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create .env file with:
```
JWT_SECRET=your-super-secret-jwt-key-here
MONGODB_URI=mongodb://localhost:27017/college_events
PORT=5000
```

4. Start MongoDB service (if using local MongoDB)

5. Start backend server:
```bash
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd college_event
```

2. Install dependencies:
```bash
npm install
```

3. Start React development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - User login

### Events
- GET `/api/events` - Get all events (with filters)
- GET `/api/events/:id` - Get single event
- POST `/api/events` - Create event (Admin only)
- PUT `/api/events/:id` - Update event (Admin only)
- DELETE `/api/events/:id` - Delete event (Admin only)

### Registrations
- POST `/api/registrations` - Register for event
- GET `/api/registrations/my-registrations` - Get user's registrations
- GET `/api/registrations/event/:eventId` - Get event registrations (Admin only)

## Key Features Explained

### Seat Management Logic
1. When student registers for an event:
   - Check if seats are available (`registeredCount < totalSeats`)
   - Prevent duplicate registrations
   - Increment `registeredCount` in Event model
   - Create Registration record

2. Real-time seat display:
   - `remainingSeats` = `totalSeats` - `registeredCount`
   - Updates automatically after each registration

### Frontend-Backend Integration
- Axios for HTTP requests
- JWT tokens stored in localStorage
- Automatic token attachment to API requests
- Real-time UI updates after API calls

## Sample Data

### Admin User
```json
{
  "name": "Admin User",
  "email": "admin@college.edu",
  "rollNumber": "ADMIN001",
  "password": "admin123",
  "department": "CSE",
  "role": "admin"
}
```

### Student User
```json
{
  "name": "John Doe",
  "email": "john@college.edu",
  "rollNumber": "CSE001",
  "password": "student123",
  "department": "CSE",
  "role": "student"
}
```

### Sample Event
```json
{
  "name": "AI/ML Hackathon 2024",
  "description": "24-hour hackathon on AI and Machine Learning",
  "type": "Hackathon",
  "department": "CSE",
  "date": "2024-03-15",
  "venue": "Computer Lab 1",
  "totalSeats": 50,
  "facultyCoordinator": "Dr. Smith"
}
```

## Viva Questions & Answers

### 1. How does seat management work?
- Each event has `totalSeats` and `registeredCount`
- `remainingSeats` is calculated as `totalSeats - registeredCount`
- When a student registers, `registeredCount` increments by 1
- Registration is blocked when `remainingSeats` = 0

### 2. How is duplicate registration prevented?
- Registration model has unique compound index on `student` + `event`
- Backend checks for existing registration before creating new one
- Returns error if student already registered for the event

### 3. How does authentication work?
- JWT tokens generated on login
- Tokens stored in localStorage on frontend
- Middleware validates tokens on protected routes
- Role-based access control for admin features

### 4. How are events categorized?
- Events have `type` field with enum values
- Frontend filters events by type
- Categories: Hackathon, Paper Presentation, Cultural Event, Workshop

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

## Future Enhancements
- Email notifications for registrations
- Event capacity waitlist
- QR code generation for events
- Payment integration for paid events
- Event feedback system
- Mobile responsive design improvements