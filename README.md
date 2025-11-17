# Cricket Turf Booking Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing cricket turf bookings.

## Features

### Core Features
- **User Authentication**: Register, login, and JWT-based authentication
- **Separate Admin Login**: Dedicated admin registration and login system
- **Turf Management**: View available turfs with details
- **Booking System**: Book turfs for specific dates and times
- **Admin Dashboard**: Manage turfs and bookings (admin only)
- **User Dashboard**: View and manage personal bookings
- **Real-time Availability**: Prevents double booking

### Unique Features ✨
- **⭐ Reviews & Ratings System**: Users can rate and review turfs after booking
- **📅 Visual Availability Calendar**: Interactive calendar showing available time slots
- **⚖️ Turf Comparison Tool**: Compare up to 3 turfs side-by-side
- **📊 Booking Statistics**: Personal analytics for users and admin dashboard stats
- **✓ Verified Reviews**: Reviews from verified bookings are marked
- **🎯 Smart Booking**: Visual slot selection with availability indicators

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- Bcrypt for password hashing

### Frontend
- React.js
- React Router
- Axios for API calls
- Vite for build tooling

## Project Structure

```
turf-management-system/
├── backend/
│   ├── models/
│   │   ├── User.model.js
│   │   ├── Turf.model.js
│   │   └── Booking.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── turf.routes.js
│   │   └── booking.routes.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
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

3. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/turf-booking
JWT_SECRET=kjhds8f7sd8f7sd8f7sdf78sdf78sdf78sdf78sdf78sdf7sdf

NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
# MongoDB should be running on localhost:27017
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/admin/register` - Register new admin (requires admin secret key)
- `POST /api/auth/admin/login` - Login as admin (only admin accounts allowed)
- `GET /api/auth/me` - Get current user (protected)

### Turfs
- `GET /api/turfs` - Get all available turfs
- `GET /api/turfs/:id` - Get single turf
- `POST /api/turfs` - Create turf (admin only)
- `PUT /api/turfs/:id` - Update turf (admin only)
- `DELETE /api/turfs/:id` - Delete turf (admin only)

### Bookings
- `GET /api/bookings` - Get bookings (user's own or all for admin)
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PATCH /api/bookings/:id/status` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

### Reviews & Ratings
- `GET /api/reviews/turf/:turfId` - Get all reviews for a turf
- `GET /api/reviews/turf/:turfId/my-review` - Get user's review for a turf
- `POST /api/reviews` - Create or update review (requires authentication)
- `DELETE /api/reviews/:id` - Delete review

### Availability
- `GET /api/availability/turf/:turfId/:date` - Get available time slots for a turf on a date
- `GET /api/availability/turf/:turfId/calendar/:year/:month` - Get monthly availability overview

### Statistics
- `GET /api/stats/user` - Get user booking statistics (requires authentication)
- `GET /api/stats/admin` - Get admin dashboard statistics (admin only)

## How to Login as Admin

The system now supports **separate admin login/registration**! You can create admin accounts directly without needing to modify the database.

### Method 1: Admin Registration (Recommended)

1. **Navigate to Admin Registration page:**
   - Go to http://localhost:3000/admin/register
   - Or click "Admin Login" in the navbar and then "Register as Admin"

2. **Fill in the registration form:**
   - Name: Your admin name
   - Email: Your admin email
   - Phone: Your phone number
   - Password: Your password (minimum 6 characters)
   - **Admin Secret Key**: Enter the admin secret key (default: `admin123456`)

3. **Complete registration:**
   - You'll be automatically logged in and redirected to the Dashboard
   - You'll have full admin access immediately

**Note:** The admin secret key can be changed in the backend `.env` file by setting `ADMIN_SECRET_KEY=your_secret_key_here`

### Method 2: Admin Login (For Existing Admin Accounts)

1. **Navigate to Admin Login page:**
   - Go to http://localhost:3000/admin/login
   - Or click "Admin Login" in the navbar (highlighted in yellow)

2. **Enter your admin credentials:**
   - Email: Your admin email
   - Password: Your admin password

3. **Login:**
   - You'll be redirected to the Dashboard
   - Only accounts with `role: 'admin'` can login through this route

**Important:** Regular users cannot login through `/admin/login` - they will get an "Access denied" error. This ensures only admin accounts can access admin features.

### Method 3: Using the Admin Script (Alternative)

1. Register a normal user account through the frontend
2. Run the admin creation script:
   ```bash
   cd backend
   npm run create-admin <your-email>
   ```
3. Then use **Method 2** (Admin Login) to login

### Method 4: Manual Database Update (Advanced)

If you prefer to manually update the database, you can use MongoDB Compass or mongo shell to change a user's role to `"admin"`, then use the Admin Login page.

**MongoDB Shell command:**
```javascript
use turf-booking
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## Usage

1. Start both backend and frontend servers
2. Register a new account or login
3. Browse available turfs
4. Select a turf and book a time slot
5. View your bookings in "My Bookings"
6. Admin users can access the Dashboard to manage turfs and bookings

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `ADMIN_SECRET_KEY` - Secret key for admin registration (default: admin123456)
- `NODE_ENV` - Environment (development/production)

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## License

ISC

