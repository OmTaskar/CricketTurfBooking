# Cricket Turf Booking Management System - Detailed Project Explanation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [Important Terms & Concepts](#important-terms--concepts)
4. [Project Structure](#project-structure)
5. [Key Features Explained](#key-features-explained)
6. [Database Models](#database-models)
7. [Authentication & Authorization](#authentication--authorization)
8. [API Endpoints](#api-endpoints)
9. [Frontend Architecture](#frontend-architecture)
10. [Data Flow](#data-flow)

---

## 🎯 Project Overview

This is a **full-stack web application** for managing cricket turf (sports field) bookings. It allows users to browse available cricket turfs, book time slots, and manage their bookings. Administrators can manage turfs, view all bookings, and access analytics.

**Purpose**: To digitize and streamline the process of booking cricket turfs, making it easier for customers to find and reserve playing time, and for administrators to manage their facilities.

---

## 🏗️ Architecture & Technology Stack

### **MERN Stack**
The project uses the **MERN** stack, which stands for:
- **M** - **MongoDB**: NoSQL database for storing data
- **E** - **Express.js**: Web framework for Node.js (backend)
- **R** - **React.js**: JavaScript library for building user interfaces (frontend)
- **N** - **Node.js**: JavaScript runtime environment (backend)

### **Backend Technologies**
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework for building REST APIs
- **MongoDB**: Document-based database
- **Mongoose**: ODM (Object Data Modeling) library for MongoDB
- **JWT (JSON Web Tokens)**: For authentication
- **Bcrypt**: For password hashing
- **CORS**: Cross-Origin Resource Sharing middleware
- **Express-validator**: Input validation middleware

### **Frontend Technologies**
- **React.js**: UI library for building interactive interfaces
- **React Router**: For client-side routing
- **Axios**: HTTP client for API requests
- **Vite**: Modern build tool and development server
- **date-fns**: Date utility library

---

## 📚 Important Terms & Concepts

### **1. Turf**
- **Definition**: A cricket playing field or sports ground
- **In the system**: A bookable facility with properties like name, location, price, facilities, etc.
- **Example**: "Greenfield Cricket Turf" located at "123 Sports Avenue"

### **2. Booking**
- **Definition**: A reservation of a turf for a specific date and time slot
- **Components**: 
  - User who made the booking
  - Turf being booked
  - Date and time (start time and end time)
  - Total cost calculated based on hours and price per hour
  - Status (pending, confirmed, cancelled, completed)

### **3. Authentication vs Authorization**
- **Authentication**: Verifying who you are (login/register)
  - Example: Logging in with email and password
- **Authorization**: Verifying what you can do (permissions)
  - Example: Only admins can delete turfs

### **4. JWT (JSON Web Token)**
- **Definition**: A secure way to transmit information between parties
- **How it works**: 
  1. User logs in
  2. Server creates a token containing user ID
  3. Token is sent to client and stored
  4. Client sends token with every request
  5. Server verifies token to identify user
- **Purpose**: Maintains user session without storing state on server

### **5. Middleware**
- **Definition**: Functions that execute between receiving a request and sending a response
- **Examples in this project**:
  - `authenticate`: Checks if user is logged in
  - `isAdmin`: Checks if user has admin role
  - `express.json()`: Parses JSON request bodies

### **6. REST API**
- **Definition**: Representational State Transfer - a way to design web services
- **HTTP Methods Used**:
  - `GET`: Retrieve data (e.g., get all turfs)
  - `POST`: Create new data (e.g., create booking)
  - `PUT/PATCH`: Update data (e.g., update booking status)
  - `DELETE`: Remove data (e.g., delete booking)

### **7. Context API (React)**
- **Definition**: React's built-in state management solution
- **In this project**: `AuthContext` manages user authentication state globally
- **Purpose**: Share user data across all components without prop drilling

### **8. Protected Routes**
- **Definition**: Routes that require authentication to access
- **Implementation**: `PrivateRoute` component checks if user is logged in
- **Example**: `/dashboard` and `/bookings` are protected

### **9. Populate (Mongoose)**
- **Definition**: Replacing referenced IDs with actual document data
- **Example**: Booking contains `user: ObjectId`, populate replaces it with full user object (name, email, etc.)

### **10. Schema (Mongoose)**
- **Definition**: Structure/blueprint for documents in a collection
- **Purpose**: Defines what fields a document can have and their types
- **Example**: User schema defines name, email, password, role fields

### **11. Model (Mongoose)**
- **Definition**: A class that represents a MongoDB collection
- **Purpose**: Provides methods to interact with the database (create, read, update, delete)
- **Example**: `User` model represents the `users` collection

### **12. Bcrypt**
- **Definition**: Password hashing library
- **Purpose**: Securely store passwords (never store plain text passwords)
- **How it works**: Converts password into irreversible hash before saving

### **13. CORS (Cross-Origin Resource Sharing)**
- **Definition**: Mechanism to allow requests from different origins
- **Purpose**: Frontend (localhost:3000) can communicate with backend (localhost:5000)

### **14. Environment Variables (.env)**
- **Definition**: Configuration values stored outside code
- **Purpose**: Keep sensitive data (API keys, secrets) secure
- **Examples**: `JWT_SECRET`, `MONGODB_URI`, `PORT`

### **15. Time Slot**
- **Definition**: A specific time period for booking (e.g., 10:00 AM - 12:00 PM)
- **Validation**: System prevents overlapping bookings for same turf and time

### **16. Availability Calendar**
- **Definition**: Visual representation showing which time slots are available
- **Purpose**: Help users quickly see when a turf is free

### **17. Review & Rating**
- **Definition**: User feedback about a turf
- **Components**: 
  - Rating (1-5 stars)
  - Comment (text review)
  - Verified status (if reviewer actually booked the turf)

### **18. Statistics/Analytics**
- **Definition**: Data insights and metrics
- **User Stats**: Personal booking history, spending, etc.
- **Admin Stats**: Total bookings, revenue, popular turfs, etc.

---

## 📁 Project Structure

```
Turf Management System/
├── backend/                    # Server-side code
│   ├── models/                 # Database schemas
│   │   ├── User.model.js       # User schema (customers & admins)
│   │   ├── Turf.model.js       # Turf schema (sports fields)
│   │   ├── Booking.model.js    # Booking schema (reservations)
│   │   └── Review.model.js     # Review schema (ratings & comments)
│   ├── routes/                 # API endpoint handlers
│   │   ├── auth.routes.js      # Authentication endpoints
│   │   ├── turf.routes.js      # Turf CRUD operations
│   │   ├── booking.routes.js   # Booking operations
│   │   ├── review.routes.js    # Review operations
│   │   ├── availability.routes.js  # Availability checking
│   │   └── stats.routes.js     # Statistics endpoints
│   ├── middleware/             # Request processing functions
│   │   └── auth.middleware.js  # Authentication & authorization
│   ├── scripts/                # Utility scripts
│   │   └── createAdmin.js      # Script to create admin users
│   ├── server.js               # Main server file
│   └── package.json            # Backend dependencies
│
├── frontend/                   # Client-side code
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Navbar.jsx      # Navigation bar
│   │   │   ├── PrivateRoute.jsx # Route protection
│   │   │   ├── AvailabilityCalendar.jsx  # Calendar component
│   │   │   └── Reviews.jsx     # Review display component
│   │   ├── pages/              # Page components
│   │   │   ├── Home.jsx        # Landing page
│   │   │   ├── Login.jsx       # User login
│   │   │   ├── Register.jsx    # User registration
│   │   │   ├── AdminLogin.jsx  # Admin login
│   │   │   ├── AdminRegister.jsx # Admin registration
│   │   │   ├── Turfs.jsx       # List all turfs
│   │   │   ├── TurfDetail.jsx  # Single turf details
│   │   │   ├── Bookings.jsx    # User bookings page
│   │   │   ├── Dashboard.jsx   # Admin dashboard
│   │   │   ├── TurfCompare.jsx # Compare turfs
│   │   │   └── Stats.jsx       # Statistics page
│   │   ├── context/            # React Context
│   │   │   └── AuthContext.jsx # Authentication state
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   └── package.json            # Frontend dependencies
│
└── README.md                   # Project documentation
```

---

## ✨ Key Features Explained

### **1. User Authentication System**
- **Registration**: New users create accounts with name, email, password, phone
- **Login**: Users authenticate with email and password
- **JWT Tokens**: Secure session management
- **Password Hashing**: Passwords encrypted using bcrypt before storage

### **2. Admin System**
- **Separate Admin Login**: Admins have dedicated login route
- **Admin Registration**: Requires secret key to create admin accounts
- **Role-Based Access**: Admins can access features regular users cannot
- **Admin Dashboard**: Manage turfs, view all bookings, see statistics

### **3. Turf Management**
- **CRUD Operations**: Create, Read, Update, Delete turfs
- **Turf Properties**: Name, location, price per hour, facilities, images, capacity
- **Availability Status**: Turfs can be marked as available/unavailable
- **Average Rating**: Calculated from user reviews

### **4. Booking System**
- **Time Slot Selection**: Users choose date, start time, and end time
- **Conflict Prevention**: System prevents double booking
- **Automatic Calculation**: Total hours and amount calculated automatically
- **Status Management**: Bookings have statuses (pending, confirmed, cancelled, completed)
- **Payment Status**: Track payment state (pending, paid, refunded)

### **5. Reviews & Ratings**
- **Rating System**: 1-5 star ratings
- **Text Reviews**: Users can write comments
- **Verified Reviews**: Reviews from actual bookings are marked as verified
- **One Review Per User**: Each user can review a turf only once
- **Average Rating**: Automatically calculated and displayed

### **6. Availability Calendar**
- **Visual Calendar**: Interactive calendar showing available time slots
- **Real-time Updates**: Shows current booking status
- **Monthly View**: See availability for entire month
- **Time Slot Indicators**: Visual representation of booked/available slots

### **7. Turf Comparison Tool**
- **Side-by-Side Comparison**: Compare up to 3 turfs simultaneously
- **Compare Features**: Price, location, facilities, ratings, etc.
- **Help Decision Making**: Users can make informed choices

### **8. Statistics & Analytics**
- **User Statistics**: 
  - Total bookings
  - Total spending
  - Favorite turfs
  - Booking history
- **Admin Statistics**:
  - Total bookings across all users
  - Revenue
  - Popular turfs
  - Booking trends

---

## 🗄️ Database Models

### **1. User Model**
```javascript
{
  name: String,           // User's full name
  email: String,          // Unique email address
  password: String,       // Hashed password
  phone: String,          // Contact number
  role: String,           // 'user' or 'admin'
  timestamps: true        // createdAt, updatedAt
}
```

**Key Features**:
- Password automatically hashed before saving
- Email must be unique
- Default role is 'user'
- Methods: `comparePassword()` for login verification

### **2. Turf Model**
```javascript
{
  name: String,                    // Turf name
  location: String,                // Address/location
  pricePerHour: Number,            // Hourly rate
  description: String,             // Detailed description
  facilities: [String],            // Array of facilities (e.g., ["Parking", "Cafeteria"])
  image: String,                   // Image URL
  capacity: Number,                // Maximum players (default: 22)
  isAvailable: Boolean,            // Availability status
  createdBy: ObjectId,             // Reference to User (admin who created)
  averageRating: Number,           // Calculated average (0-5)
  reviewCount: Number,             // Total number of reviews
  timestamps: true
}
```

### **3. Booking Model**
```javascript
{
  user: ObjectId,                  // Reference to User
  turf: ObjectId,                  // Reference to Turf
  date: Date,                      // Booking date
  startTime: String,               // Start time (e.g., "10:00")
  endTime: String,                 // End time (e.g., "12:00")
  totalHours: Number,              // Calculated hours
  totalAmount: Number,             // Calculated cost
  status: String,                  // 'pending', 'confirmed', 'cancelled', 'completed'
  paymentStatus: String,           // 'pending', 'paid', 'refunded'
  timestamps: true
}
```

**Key Features**:
- Unique index on (turf, date, startTime, endTime) to prevent double booking
- Automatic calculation of totalHours and totalAmount

### **4. Review Model**
```javascript
{
  user: ObjectId,                  // Reference to User (reviewer)
  turf: ObjectId,                  // Reference to Turf
  booking: ObjectId,               // Reference to Booking (optional)
  rating: Number,                  // 1-5 stars
  comment: String,                 // Review text
  verified: Boolean,               // True if from actual booking
  timestamps: true
}
```

**Key Features**:
- Unique index on (user, turf) - one review per user per turf
- Static method `getAverageRating()` calculates average rating

---

## 🔐 Authentication & Authorization

### **Authentication Flow**

1. **Registration**:
   ```
   User fills form → POST /api/auth/register
   → Server validates input
   → Password hashed with bcrypt
   → User saved to database
   → JWT token generated
   → Token sent to client
   → Client stores token in localStorage
   ```

2. **Login**:
   ```
   User enters credentials → POST /api/auth/login
   → Server finds user by email
   → Password compared with bcrypt
   → If match, JWT token generated
   → Token sent to client
   → Client stores token
   ```

3. **Protected Requests**:
   ```
   Client makes request → Token included in Authorization header
   → Middleware extracts token
   → JWT verified
   → User data attached to request
   → Route handler processes request
   ```

### **Authorization Levels**

1. **Public Routes**: Anyone can access
   - Home page
   - Turf listing
   - Turf details

2. **Authenticated Routes**: Requires login
   - Bookings page
   - Statistics page
   - Create booking
   - Write review

3. **Admin Routes**: Requires admin role
   - Admin dashboard
   - Create/Edit/Delete turfs
   - View all bookings
   - Admin statistics

### **Middleware Functions**

**`authenticate`**:
- Extracts JWT token from request header
- Verifies token signature
- Finds user in database
- Attaches user to request object
- Returns 401 if token invalid/missing

**`isAdmin`**:
- Checks if `req.user.role === 'admin'`
- Returns 403 if not admin
- Allows request to proceed if admin

---

## 🌐 API Endpoints

### **Authentication Endpoints**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/auth/admin/register` | Register admin (needs secret key) | No |
| POST | `/api/auth/admin/login` | Admin login | No |
| GET | `/api/auth/me` | Get current user info | Yes |

### **Turf Endpoints**

| Method | Endpoint | Description | Auth Required | Admin Only |
|--------|----------|-------------|---------------|------------|
| GET | `/api/turfs` | Get all turfs | No | No |
| GET | `/api/turfs/:id` | Get single turf | No | No |
| POST | `/api/turfs` | Create turf | Yes | Yes |
| PUT | `/api/turfs/:id` | Update turf | Yes | Yes |
| DELETE | `/api/turfs/:id` | Delete turf | Yes | Yes |

### **Booking Endpoints**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/bookings` | Get bookings (own or all if admin) | Yes |
| GET | `/api/bookings/:id` | Get single booking | Yes |
| POST | `/api/bookings` | Create booking | Yes |
| PATCH | `/api/bookings/:id/status` | Update booking status | Yes |
| DELETE | `/api/bookings/:id` | Delete booking | Yes |

### **Review Endpoints**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/reviews/turf/:turfId` | Get all reviews for turf | No |
| GET | `/api/reviews/turf/:turfId/my-review` | Get user's review | Yes |
| POST | `/api/reviews` | Create/update review | Yes |
| DELETE | `/api/reviews/:id` | Delete review | Yes |

### **Availability Endpoints**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/availability/turf/:turfId/:date` | Get available slots for date | No |
| GET | `/api/availability/turf/:turfId/calendar/:year/:month` | Get monthly availability | No |

### **Statistics Endpoints**

| Method | Endpoint | Description | Auth Required | Admin Only |
|--------|----------|-------------|---------------|------------|
| GET | `/api/stats/user` | Get user statistics | Yes | No |
| GET | `/api/stats/admin` | Get admin statistics | Yes | Yes |

---

## 🎨 Frontend Architecture

### **Component Structure**

1. **Pages**: Full page components
   - `Home.jsx`: Landing page with turf listings
   - `Turfs.jsx`: All turfs page
   - `TurfDetail.jsx`: Individual turf details with booking form
   - `Bookings.jsx`: User's booking history
   - `Dashboard.jsx`: Admin management dashboard
   - `Stats.jsx`: Statistics visualization
   - `TurfCompare.jsx`: Comparison tool

2. **Components**: Reusable UI elements
   - `Navbar.jsx`: Navigation with user menu
   - `PrivateRoute.jsx`: Route protection wrapper
   - `AvailabilityCalendar.jsx`: Calendar visualization
   - `Reviews.jsx`: Review display and submission

3. **Context**: Global state management
   - `AuthContext.jsx`: Manages authentication state, user data, login/logout functions

### **Routing**

React Router handles client-side routing:
- `/` - Home page
- `/turfs` - All turfs
- `/turfs/:id` - Turf details
- `/bookings` - User bookings (protected)
- `/dashboard` - Admin dashboard (protected)
- `/compare` - Turf comparison
- `/stats` - Statistics (protected)

### **State Management**

- **Local State**: Component-level state using `useState`
- **Context API**: Global authentication state via `AuthContext`
- **API State**: Data fetched from backend using `axios`

### **Data Flow**

```
User Action (e.g., click "Book")
  ↓
Component calls function
  ↓
Axios makes HTTP request to backend
  ↓
Backend processes request
  ↓
Database operation (create/read/update/delete)
  ↓
Response sent back
  ↓
Frontend updates UI
```

---

## 🔄 Data Flow Examples

### **Example 1: User Books a Turf**

1. User selects turf and time slot on `TurfDetail` page
2. User clicks "Book Now" button
3. Frontend sends `POST /api/bookings` with:
   ```json
   {
     "turf": "turf_id",
     "date": "2024-01-15",
     "startTime": "10:00",
     "endTime": "12:00"
   }
   ```
4. Backend `authenticate` middleware verifies JWT token
5. Backend checks for conflicting bookings
6. Backend calculates `totalHours` and `totalAmount`
7. Backend creates booking in database
8. Backend returns booking object
9. Frontend shows success message and redirects to bookings page

### **Example 2: Admin Creates Turf**

1. Admin fills form on Dashboard
2. Frontend sends `POST /api/turfs` with turf data
3. Backend `authenticate` middleware verifies token
4. Backend `isAdmin` middleware checks admin role
5. Backend creates turf in database
6. Backend returns created turf
7. Frontend updates turf list

### **Example 3: User Writes Review**

1. User navigates to turf detail page
2. User clicks "Write Review"
3. User submits rating and comment
4. Frontend sends `POST /api/reviews`
5. Backend checks if user has booking for this turf
6. Backend creates/updates review
7. Backend recalculates turf's average rating
8. Frontend refreshes reviews section

---

## 🔧 Key Technical Concepts

### **1. Password Hashing with Bcrypt**

**Why?** Never store passwords in plain text.

**How?**
```javascript
// Before saving user
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// During login
const isMatch = await user.comparePassword(password);
```

**Process**:
- Registration: Password → Bcrypt hash → Store hash
- Login: Input password → Hash it → Compare with stored hash

### **2. JWT Token Structure**

**Token contains**:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "iat": 1234567890,
  "exp": 1234567890
}
```

**Usage**:
- Stored in `localStorage` on client
- Sent in `Authorization: Bearer <token>` header
- Verified on every protected request

### **3. Conflict Prevention in Bookings**

**Problem**: Prevent two bookings for same turf at same time.

**Solution**: 
- Unique index on (turf, date, startTime, endTime)
- Additional check for overlapping time ranges:
  ```javascript
  $or: [
    { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
  ]
  ```

### **4. Populate in Mongoose**

**Without populate**:
```javascript
{
  user: "507f1f77bcf86cd799439011",  // Just an ID
  turf: "507f1f77bcf86cd799439012"
}
```

**With populate**:
```javascript
{
  user: {
    _id: "507f1f77bcf86cd799439011",
    name: "John Doe",
    email: "john@example.com"
  },
  turf: {
    _id: "507f1f77bcf86cd799439012",
    name: "Greenfield Turf",
    location: "123 Sports Ave"
  }
}
```

### **5. Context API for Auth**

**Problem**: User data needed in multiple components.

**Solution**: `AuthContext` provides:
- `user`: Current user object
- `login()`: Login function
- `logout()`: Logout function
- `isAuthenticated`: Boolean
- `isAdmin`: Boolean

**Usage**:
```javascript
const { user, logout, isAdmin } = useAuth();
```

---

## 🚀 How the System Works Together

1. **User visits website** → React app loads
2. **User registers/logs in** → JWT token stored
3. **User browses turfs** → API fetches turf data
4. **User selects turf** → Availability checked
5. **User books slot** → Booking created, conflict checked
6. **User views bookings** → API fetches user's bookings
7. **User writes review** → Review saved, rating updated
8. **Admin manages turfs** → CRUD operations on turfs
9. **Admin views stats** → Aggregated data from database

---

## 📝 Summary

This **Cricket Turf Booking Management System** is a complete full-stack application that:

- **Manages Users**: Registration, login, role-based access
- **Manages Turfs**: CRUD operations, availability tracking
- **Manages Bookings**: Time slot reservations, conflict prevention
- **Manages Reviews**: Ratings and comments system
- **Provides Analytics**: Statistics for users and admins
- **Offers Tools**: Comparison tool, availability calendar

The system uses modern web technologies (MERN stack) and follows best practices for security (JWT, password hashing), data validation, and user experience.

---

## 🎓 Learning Points

This project demonstrates:
- Full-stack development
- RESTful API design
- Authentication and authorization
- Database modeling and relationships
- State management in React
- Protected routes
- Input validation
- Error handling
- Real-time data updates
- User experience design

---

*This document provides a comprehensive explanation of the Cricket Turf Booking Management System. For setup instructions, refer to README.md.*


