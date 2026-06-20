// server.js
// ============================================
// DecodeLabs - Project 3: Database Integration
// Stack: Node.js + Express + MongoDB + Mongoose
// ============================================

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB Database
connectDB();

const app = express();

// ─────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────
app.use(express.json()); // Parse incoming JSON request bodies

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));

// Root route - API info
app.get('/', (req, res) => {
  res.json({
    message: '🚀 DecodeLabs Project 3 - Database Integration API',
    version: '1.0.0',
    endpoints: {
      users: {
        'POST   /api/users':       'Create a new user',
        'GET    /api/users':       'Get all users',
        'GET    /api/users/:id':   'Get user by ID',
        'PUT    /api/users/:id':   'Update user by ID',
        'DELETE /api/users/:id':   'Delete user by ID',
      },
      posts: {
        'POST   /api/posts':       'Create a new post',
        'GET    /api/posts':       'Get all posts (with author details)',
        'GET    /api/posts/:id':   'Get post by ID',
        'PUT    /api/posts/:id':   'Update post by ID',
        'DELETE /api/posts/:id':   'Delete post by ID',
      },
    },
  });
});

// ─────────────────────────────────────────────
// 404 Handler - Unknown routes
// ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ─────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 API Docs available at http://localhost:${PORT}/\n`);
});
