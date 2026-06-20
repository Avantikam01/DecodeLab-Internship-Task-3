// routes/userRoutes.js
// ============================================
// Pillar 3: THE ACTION - CRUD + RESTful HTTP
// ============================================
//
// CREATE  --> HTTP POST   --> MongoDB insertOne
// READ    --> HTTP GET    --> MongoDB find / findById
// UPDATE  --> HTTP PUT    --> MongoDB findByIdAndUpdate
// DELETE  --> HTTP DELETE --> MongoDB findByIdAndDelete

const express = require('express');
const router = express.Router();
const User = require('../models/User');

// ─────────────────────────────────────────────
// CREATE - POST /api/users
// Adds a new user to the database
// ─────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, email, age, role } = req.body;

    // Mongoose automatically validates against schema rules
    const newUser = await User.create({ name, email, age, role });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser,
    });
  } catch (error) {
    // Handle duplicate email error (UNIQUE constraint)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists. Use a different email.',
      });
    }
    res.status(400).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────────
// READ ALL - GET /api/users
// Retrieves all users from the database
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const users = await User.find({ isActive: true }).select('-__v');

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────────
// READ ONE - GET /api/users/:id
// Retrieves a single user by ID
// ─────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-__v');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────────
// UPDATE - PUT /api/users/:id
// Updates an existing user's data
// ─────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Return updated document
        runValidators: true, // Re-run schema validations on update
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE - DELETE /api/users/:id
// Removes a user from the database
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      message: `User "${deletedUser.name}" deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
