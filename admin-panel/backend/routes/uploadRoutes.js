const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { verifyToken } = require('../middleware/auth');
const { uploadSingle, uploadMultiple } = require('../middleware/upload');

// Protected routes
router.get('/', verifyToken, uploadController.getAllUploads);
router.post('/', verifyToken, uploadSingle, uploadController.uploadFile);
router.post('/multiple', verifyToken, uploadMultiple, uploadController.uploadFile);
router.delete('/:id', verifyToken, uploadController.deleteFile);

// Dashboard stats
router.get('/stats/dashboard', verifyToken, uploadController.getDashboardStats);

// Categories
router.get('/categories', verifyToken, uploadController.getCategories);

module.exports = router;
