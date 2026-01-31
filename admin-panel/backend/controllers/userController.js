/**
 * User Management Controller
 * CRUD operations for users
 */

const bcrypt = require('bcrypt');
const { pool } = require('../config/database');

/**
 * Get All Users
 * @route GET /api/users
 */
const getAllUsers = async (req, res) => {
    try {
        const [users] = await pool.query(
            'SELECT id, name, email, role, status, created_at FROM users ORDER BY created_at DESC'
        );

        res.json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Get Dashboard Statistics
 * @route GET /api/users/stats
 */
const getStats = async (req, res) => {
    try {
        const [totalUsers] = await pool.query('SELECT COUNT(*) as count FROM users');
        const [activeUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE status = ?', ['active']);
        const [inactiveUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE status = ?', ['inactive']);
        const [adminUsers] = await pool.query('SELECT COUNT(*) as count FROM users WHERE role = ?', ['admin']);

        res.json({
            success: true,
            data: {
                totalUsers: totalUsers[0].count,
                activeUsers: activeUsers[0].count,
                inactiveUsers: inactiveUsers[0].count,
                adminUsers: adminUsers[0].count
            }
        });

    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Create New User
 * @route POST /api/users
 */
const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Input validation
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and password are required'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email format'
            });
        }

        // Check if email already exists
        const [existingUser] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

        // Insert user
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, role, status, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
            [name, email, hashedPassword, role || 'user', 'active']
        );

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {
                id: result.insertId,
                name,
                email,
                role: role || 'user'
            }
        });

    } catch (error) {
        console.error('Create user error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Update User
 * @route PUT /api/users/:id
 */
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role, status } = req.body;

        // Check if user exists
        const [users] = await pool.query('SELECT id FROM users WHERE id = ?', [id]);
        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Update user
        await pool.query(
            'UPDATE users SET name = ?, email = ?, role = ?, status = ? WHERE id = ?',
            [name, email, role, status, id]
        );

        res.json({
            success: true,
            message: 'User updated successfully'
        });

    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

/**
 * Delete User
 * @route DELETE /api/users/:id
 */
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if user exists
        const [users] = await pool.query('SELECT id FROM users WHERE id = ?', [id]);
        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Delete user
        await pool.query('DELETE FROM users WHERE id = ?', [id]);

        res.json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

module.exports = {
    getAllUsers,
    getStats,
    createUser,
    updateUser,
    deleteUser
};
