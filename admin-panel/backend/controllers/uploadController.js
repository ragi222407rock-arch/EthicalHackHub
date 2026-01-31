const db = require('../config/database');
const fs = require('fs');
const path = require('path');

// Get all uploads
exports.getAllUploads = async (req, res) => {
    try {
        const [uploads] = await db.query(`
            SELECT u.*, a.username as uploaded_by_name
            FROM uploads u
            LEFT JOIN admins a ON u.uploaded_by = a.id
            ORDER BY u.uploaded_at DESC
        `);
        res.json({ success: true, data: uploads });
    } catch (error) {
        console.error('Error fetching uploads:', error);
        res.status(500).json({ success: false, message: 'Error fetching uploads' });
    }
};

// Upload file
exports.uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const file = req.file;
        const fileType = file.mimetype.split('/')[0]; // image, application, etc.

        // Determine folder
        let folder = 'media';
        if (req.body.type === 'course') folder = 'courses';
        else if (req.body.type === 'blog') folder = 'blogs';
        else if (req.body.type === 'lab') folder = 'labs';
        else if (fileType === 'application') folder = 'documents';

        const filePath = `/uploads/${folder}/${file.filename}`;

        // Save to database
        const [result] = await db.query(`
            INSERT INTO uploads (filename, original_name, file_path, file_type, file_size, mime_type, uploaded_by)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [file.filename, file.originalname, filePath, fileType, file.size, file.mimetype, req.admin.id]);

        res.status(201).json({
            success: true,
            message: 'File uploaded successfully',
            data: {
                id: result.insertId,
                filename: file.filename,
                original_name: file.originalname,
                file_path: filePath,
                file_type: fileType,
                file_size: file.size,
                url: filePath
            }
        });
    } catch (error) {
        console.error('Error uploading file:', error);
        res.status(500).json({ success: false, message: 'Error uploading file' });
    }
};

// Delete file
exports.deleteFile = async (req, res) => {
    try {
        // Get file info
        const [files] = await db.query('SELECT * FROM uploads WHERE id = ?', [req.params.id]);

        if (files.length === 0) {
            return res.status(404).json({ success: false, message: 'File not found' });
        }

        const file = files[0];

        // Delete from filesystem
        const absolutePath = path.join(__dirname, '../..', file.file_path);
        if (fs.existsSync(absolutePath)) {
            fs.unlinkSync(absolutePath);
        }

        // Delete from database
        await db.query('DELETE FROM uploads WHERE id = ?', [req.params.id]);

        res.json({ success: true, message: 'File deleted successfully' });
    } catch (error) {
        console.error('Error deleting file:', error);
        res.status(500).json({ success: false, message: 'Error deleting file' });
    }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
    try {
        const [[courseStats]] = await db.query('SELECT COUNT(*) as total, SUM(is_published) as published FROM courses');
        const [[blogStats]] = await db.query('SELECT COUNT(*) as total, SUM(is_published) as published FROM blogs');
        const [[labStats]] = await db.query('SELECT COUNT(*) as total, SUM(is_published) as published FROM labs');
        const [[userStats]] = await db.query('SELECT COUNT(*) as total FROM users WHERE status = "active"');
        const [[uploadStats]] = await db.query('SELECT COUNT(*) as total FROM uploads');

        res.json({
            success: true,
            data: {
                courses: {
                    total: courseStats.total || 0,
                    published: courseStats.published || 0
                },
                blogs: {
                    total: blogStats.total || 0,
                    published: blogStats.published || 0
                },
                labs: {
                    total: labStats.total || 0,
                    published: labStats.published || 0
                },
                users: {
                    total: userStats.total || 0
                },
                uploads: {
                    total: uploadStats.total || 0
                }
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ success: false, message: 'Error fetching stats' });
    }
};

// Get categories
exports.getCategories = async (req, res) => {
    try {
        const type = req.query.type;
        let query = 'SELECT * FROM categories';
        let params = [];

        if (type) {
            query += ' WHERE type = ?';
            params.push(type);
        }

        query += ' ORDER BY name ASC';

        const [categories] = await db.query(query, params);
        res.json({ success: true, data: categories });
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ success: false, message: 'Error fetching categories' });
    }
};
