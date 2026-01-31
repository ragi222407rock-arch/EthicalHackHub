const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const { verifyToken } = require('../middleware/auth');
const { uploadThumbnail } = require('../middleware/upload');

// Admin routes (protected)
router.get('/', verifyToken, blogController.getAllBlogs);
router.get('/:id', verifyToken, blogController.getBlog);
router.post('/', verifyToken, uploadThumbnail, blogController.createBlog);
router.put('/:id', verifyToken, uploadThumbnail, blogController.updateBlog);
router.delete('/:id', verifyToken, blogController.deleteBlog);
router.post('/:id/publish', verifyToken, blogController.togglePublish);

// Public routes
router.get('/public/all', blogController.getPublishedBlogs);

module.exports = router;
