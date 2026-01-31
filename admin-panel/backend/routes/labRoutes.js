const express = require('express');
const router = express.Router();
const labController = require('../controllers/labController');
const { verifyToken } = require('../middleware/auth');

// Admin routes (protected)
router.get('/', verifyToken, labController.getAllLabs);
router.get('/:id', verifyToken, labController.getLab);
router.post('/', verifyToken, labController.createLab);
router.put('/:id', verifyToken, labController.updateLab);
router.delete('/:id', verifyToken, labController.deleteLab);
router.post('/:id/publish', verifyToken, labController.togglePublish);

// Public routes
router.get('/public/all', labController.getPublishedLabs);

module.exports = router;
