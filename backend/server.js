// server.js
// Main entry point for the backend server

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api/auth', authRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the One Stop Society Event Planner backend API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

/*
How to set up and run the backend:

1. Install dependencies:
   npm install

2. Set up the database:
   - Make sure MySQL is running on your system
   - Update the .env file with your MySQL credentials
   - Run the database setup script:
     node setup.js
   - This will create the 'society_events' database and 'users' table

3. Start the server in development mode (with nodemon):
   npm run dev

4. Or start normally:
   npm start

The server will run on http://localhost:5000

API Endpoints:
- POST /api/auth/signup - Register a new user
- POST /api/auth/login - Login and get JWT token
- GET /api/auth/profile - Get user profile (requires Bearer token)
*/
