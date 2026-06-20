// routes/postRoutes.js
// ============================================
// CRUD for Posts + One-to-Many Relationship
// ============================================

const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');

// CREATE - POST /api/posts
router.post('/', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;

    // Verify the author (user) exists before creating post
    const userExists = await User.findById(author);
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: 'Author not found. Please provide a valid user ID.',
      });
    }

    const newPost = await Post.create({ title, content, author, tags });

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// READ ALL - GET /api/posts
// Uses .populate() to JOIN user data (like SQL JOIN)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name email')  // Fetch author's name & email
      .select('-__v')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// READ ONE - GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name email role');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE - PUT /api/posts/:id
router.put('/:id', async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updated,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE - DELETE /api/posts/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.status(200).json({
      success: true,
      message: `Post "${deleted.title}" deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
