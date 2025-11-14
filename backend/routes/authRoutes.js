// routes/authRoutes.js
// Defines routes for user signup, login, and profile

import express from 'express';
import { signup, login, profile } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Signup route
router.post('/signup', signup);

// Login route
router.post('/login', login);

// Profile route (protected)
router.get('/profile', protect, profile);

export default router;
