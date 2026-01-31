const db = require('../config/database');
const path = require('path');

// Get all courses
exports.getAllCourses = async (req, res) => {
    try {
        const [courses] = await db.query(`
            SELECT c.*, cat.name as category_name, a.username as created_by_name
            FROM courses c
            LEFT JOIN categories cat ON c.category_id = cat.id
            LEFT JOIN admins a ON c.created_by = a.id
            ORDER BY c.created_at DESC
        `);
        res.json({ success: true, data: courses });
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ success: false, message: 'Error fetching courses' });
    }
};

// Get single course
exports.getCourse = async (req, res) => {
    try {
        const [courses] = await db.query(`
            SELECT c.*, cat.name as category_name
            FROM courses c
            LEFT JOIN categories cat ON c.category_id = cat.id
            WHERE c.id = ?
        `, [req.params.id]);

        if (courses.length === 0) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        res.json({ success: true, data: courses[0] });
    } catch (error) {
        console.error('Error fetching course:', error);
        res.status(500).json({ success: false, message: 'Error fetching course' });
    }
};

// Create course
exports.createCourse = async (req, res) => {
    try {
        const { title, description, content, category_id, level, duration, price, is_free, total_lessons } = req.body;

        // Generate slug from title
        const slug = title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');

        // Get thumbnail path if uploaded
        const thumbnail = req.file ? `/uploads/courses/${req.file.filename}` : null;

        const [result] = await db.query(`
            INSERT INTO courses (title, slug, description, content, thumbnail, category_id, level, duration, price, is_free, total_lessons, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [title, slug, description, content, thumbnail, category_id || null, level || 'beginner', duration, price || 0, is_free !== false, total_lessons || 0, req.admin.id]);

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            data: { id: result.insertId, slug }
        });
    } catch (error) {
        console.error('Error creating course:', error);
        res.status(500).json({ success: false, message: 'Error creating course' });
    }
};

// Update course
exports.updateCourse = async (req, res) => {
    try {
        const { title, description, content, category_id, level, duration, price, is_free, total_lessons } = req.body;
        const courseId = req.params.id;

        // Generate new slug if title changed
        const slug = title ? title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') : undefined;

        // Get thumbnail path if uploaded
        let thumbnail = undefined;
        if (req.file) {
            thumbnail = `/uploads/courses/${req.file.filename}`;
        }

        // Build update query dynamically
        const updates = [];
        const values = [];

        if (title) { updates.push('title = ?'); values.push(title); }
        if (slug) { updates.push('slug = ?'); values.push(slug); }
        if (description !== undefined) { updates.push('description = ?'); values.push(description); }
        if (content !== undefined) { updates.push('content = ?'); values.push(content); }
        if (thumbnail) { updates.push('thumbnail = ?'); values.push(thumbnail); }
        if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
        if (level) { updates.push('level = ?'); values.push(level); }
        if (duration !== undefined) { updates.push('duration = ?'); values.push(duration); }
        if (price !== undefined) { updates.push('price = ?'); values.push(price); }
        if (is_free !== undefined) { updates.push('is_free = ?'); values.push(is_free); }
        if (total_lessons !== undefined) { updates.push('total_lessons = ?'); values.push(total_lessons); }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' });
        }

        values.push(courseId);

        await db.query(`UPDATE courses SET ${updates.join(', ')} WHERE id = ?`, values);

        res.json({ success: true, message: 'Course updated successfully' });
    } catch (error) {
        console.error('Error updating course:', error);
        res.status(500).json({ success: false, message: 'Error updating course' });
    }
};

// Delete course
exports.deleteCourse = async (req, res) => {
    try {
        await db.query('DELETE FROM courses WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Course deleted successfully' });
    } catch (error) {
        console.error('Error deleting course:', error);
        res.status(500).json({ success: false, message: 'Error deleting course' });
    }
};

// Toggle publish status
exports.togglePublish = async (req, res) => {
    try {
        const [courses] = await db.query('SELECT is_published FROM courses WHERE id = ?', [req.params.id]);

        if (courses.length === 0) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        const newStatus = !courses[0].is_published;
        await db.query('UPDATE courses SET is_published = ? WHERE id = ?', [newStatus, req.params.id]);

        res.json({
            success: true,
            message: newStatus ? 'Course published' : 'Course unpublished',
            is_published: newStatus
        });
    } catch (error) {
        console.error('Error toggling publish:', error);
        res.status(500).json({ success: false, message: 'Error toggling publish status' });
    }
};

// Get published courses only (for public/user view)
exports.getPublishedCourses = async (req, res) => {
    try {
        const [courses] = await db.query(`
            SELECT c.id, c.title, c.slug, c.description, c.thumbnail, c.level, c.duration, c.price, c.is_free, c.total_lessons, cat.name as category_name
            FROM courses c
            LEFT JOIN categories cat ON c.category_id = cat.id
            WHERE c.is_published = TRUE
            ORDER BY c.created_at DESC
        `);
        res.json({ success: true, data: courses });
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ success: false, message: 'Error fetching courses' });
    }
};
