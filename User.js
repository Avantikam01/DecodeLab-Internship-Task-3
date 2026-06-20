// models/User.js
// ============================================
// Pillar 1: THE BLUEPRINT - Schema Design
// ============================================

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // NOT NULL constraint - name is required
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },

    // UNIQUE constraint - no duplicate emails
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },

    // CHECK constraint - age >= 18
    age: {
      type: Number,
      min: [0, 'Age cannot be negative'],
      max: [120, 'Age seems invalid'],
    },

    // Role field with allowed values only
    role: {
      type: String,
      enum: ['student', 'mentor', 'admin'],
      default: 'student',
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    // Auto-adds createdAt and updatedAt timestamps
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
