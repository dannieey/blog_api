const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');

router.post('/blogs', blogController.createBlog);       // Create
router.get('/blogs', blogController.getAllBlogs);       // Read all
router.get('/blogs/:id', blogController.getBlogById);   // Read one
router.put('/blogs/:id', blogController.updateBlog);    // Update
router.delete('/blogs/:id', blogController.deleteBlog); // Delete

module.exports = router;
