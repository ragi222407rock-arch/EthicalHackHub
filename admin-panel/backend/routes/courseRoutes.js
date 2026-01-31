const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { verifyToken } = require('../middleware/auth');
const { uploadThumbnail } = require('../middleware/upload');

// Admin routes (protected)
router.get('/', verifyToken, courseController.getAllCourses);
router.get('/:id', verifyToken, courseController.getCourse);
router.post('/', verifyToken, uploadThumbnail, courseController.createCourse);
router.put('/:id', verifyToken, uploadThumbnail, courseController.updateCourse);
router.delete('/:id', verifyToken, courseController.deleteCourse);
router.post('/:id/publish', verifyToken, courseController.togglePublish);

// Public routes
router.get('/public/all', courseController.getPublishedCourses);

module.exports = router;
