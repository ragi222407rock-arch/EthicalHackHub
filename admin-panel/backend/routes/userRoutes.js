/**
 * User Management Routes
 */

const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getStats,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');
const { verifyToken, checkRole } = require('../middleware/auth');

// All routes require authentication
router.use(verifyToken);

// Statistics (available to all admins)
router.get('/stats', getStats);

// User CRUD operations (admin only)
router.get('/', checkRole('admin', 'sub-admin'), getAllUsers);
router.post('/', checkRole('admin'), createUser);
router.put('/:id', checkRole('admin'), updateUser);
router.delete('/:id', checkRole('admin'), deleteUser);

module.exports = router;
