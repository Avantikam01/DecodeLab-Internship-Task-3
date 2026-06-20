// models/Post.js
// ============================================
// One-to-Many Relationship: User --> Posts
// ============================================

const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Post title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    content: {
      type: String,
      required: [true, 'Post content is required'],
    },

    // FOREIGN KEY equivalent in MongoDB
    // References the User collection - One-to-Many relationship
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',              // Points to the User model
      required: [true, 'Author is required'],
    },

    tags: [String],

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Post', postSchema);
