const db = require('../config/database');

// Get all blogs
exports.getAllBlogs = async (req, res) => {
    try {
        const [blogs] = await db.query(`
            SELECT b.*, cat.name as category_name, a.username as author_name
            FROM blogs b
            LEFT JOIN categories cat ON b.category_id = cat.id
            LEFT JOIN admins a ON b.author_id = a.id
            ORDER BY b.created_at DESC
        `);
        res.json({ success: true, data: blogs });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({ success: false, message: 'Error fetching blogs' });
    }
};

// Get single blog
exports.getBlog = async (req, res) => {
    try {
        const [blogs] = await db.query(`
            SELECT b.*, cat.name as category_name, a.username as author_name
            FROM blogs b
            LEFT JOIN categories cat ON b.category_id = cat.id
            LEFT JOIN admins a ON b.author_id = a.id
            WHERE b.id = ?
        `, [req.params.id]);

        if (blogs.length === 0) {
            return res.status(404).json({ success: false, message: 'Blog not found' });
        }

        res.json({ success: true, data: blogs[0] });
    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({ success: false, message: 'Error fetching blog' });
    }
};

// Create blog
exports.createBlog = async (req, res) => {
    try {
        const { title, excerpt, content, category_id, tags } = req.body;

        const slug = title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');

        const thumbnail = req.file ? `/uploads/blogs/${req.file.filename}` : null;

        const [result] = await db.query(`
            INSERT INTO blogs (title, slug, excerpt, content, thumbnail, category_id, tags, author_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [title, slug, excerpt, content, thumbnail, category_id || null, tags, req.admin.id]);

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            data: { id: result.insertId, slug }
        });
    } catch (error) {
        console.error('Error creating blog:', error);
        res.status(500).json({ success: false, message: 'Error creating blog' });
    }
};

// Update blog
exports.updateBlog = async (req, res) => {
    try {
        const { title, excerpt, content, category_id, tags } = req.body;
        const blogId = req.params.id;

        const slug = title ? title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') : undefined;

        let thumbnail = undefined;
        if (req.file) {
            thumbnail = `/uploads/blogs/${req.file.filename}`;
        }

        const updates = [];
        const values = [];

        if (title) { updates.push('title = ?'); values.push(title); }
        if (slug) { updates.push('slug = ?'); values.push(slug); }
        if (excerpt !== undefined) { updates.push('excerpt = ?'); values.push(excerpt); }
        if (content !== undefined) { updates.push('content = ?'); values.push(content); }
        if (thumbnail) { updates.push('thumbnail = ?'); values.push(thumbnail); }
        if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
        if (tags !== undefined) { updates.push('tags = ?'); values.push(tags); }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' });
        }

        values.push(blogId);
        await db.query(`UPDATE blogs SET ${updates.join(', ')} WHERE id = ?`, values);

        res.json({ success: true, message: 'Blog updated successfully' });
    } catch (error) {
        console.error('Error updating blog:', error);
        res.status(500).json({ success: false, message: 'Error updating blog' });
    }
};

// Delete blog
exports.deleteBlog = async (req, res) => {
    try {
        await db.query('DELETE FROM blogs WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Blog deleted successfully' });
    } catch (error) {
        console.error('Error deleting blog:', error);
        res.status(500).json({ success: false, message: 'Error deleting blog' });
    }
};

// Toggle publish
exports.togglePublish = async (req, res) => {
    try {
        const [blogs] = await db.query('SELECT is_published FROM blogs WHERE id = ?', [req.params.id]);

        if (blogs.length === 0) {
            return res.status(404).json({ success: false, message: 'Blog not found' });
        }

        const newStatus = !blogs[0].is_published;
        await db.query('UPDATE blogs SET is_published = ? WHERE id = ?', [newStatus, req.params.id]);

        res.json({
            success: true,
            message: newStatus ? 'Blog published' : 'Blog unpublished',
            is_published: newStatus
        });
    } catch (error) {
        console.error('Error toggling publish:', error);
        res.status(500).json({ success: false, message: 'Error toggling publish status' });
    }
};

// Get published blogs (public)
exports.getPublishedBlogs = async (req, res) => {
    try {
        const [blogs] = await db.query(`
            SELECT b.id, b.title, b.slug, b.excerpt, b.thumbnail, b.tags, b.views, b.created_at, cat.name as category_name, a.username as author_name
            FROM blogs b
            LEFT JOIN categories cat ON b.category_id = cat.id
            LEFT JOIN admins a ON b.author_id = a.id
            WHERE b.is_published = TRUE
            ORDER BY b.created_at DESC
        `);
        res.json({ success: true, data: blogs });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({ success: false, message: 'Error fetching blogs' });
    }
};
