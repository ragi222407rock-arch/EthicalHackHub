const db = require('../config/database');

// Get all labs
exports.getAllLabs = async (req, res) => {
    try {
        const [labs] = await db.query(`
            SELECT l.*, cat.name as category_name, a.username as created_by_name
            FROM labs l
            LEFT JOIN categories cat ON l.category_id = cat.id
            LEFT JOIN admins a ON l.created_by = a.id
            ORDER BY l.created_at DESC
        `);
        res.json({ success: true, data: labs });
    } catch (error) {
        console.error('Error fetching labs:', error);
        res.status(500).json({ success: false, message: 'Error fetching labs' });
    }
};

// Get single lab
exports.getLab = async (req, res) => {
    try {
        const [labs] = await db.query(`
            SELECT l.*, cat.name as category_name
            FROM labs l
            LEFT JOIN categories cat ON l.category_id = cat.id
            WHERE l.id = ?
        `, [req.params.id]);

        if (labs.length === 0) {
            return res.status(404).json({ success: false, message: 'Lab not found' });
        }

        res.json({ success: true, data: labs[0] });
    } catch (error) {
        console.error('Error fetching lab:', error);
        res.status(500).json({ success: false, message: 'Error fetching lab' });
    }
};

// Create lab
exports.createLab = async (req, res) => {
    try {
        const { title, description, instructions, difficulty, duration, points, category_id } = req.body;

        const slug = title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');

        const [result] = await db.query(`
            INSERT INTO labs (title, slug, description, instructions, difficulty, duration, points, category_id, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [title, slug, description, instructions, difficulty || 'easy', duration, points || 0, category_id || null, req.admin.id]);

        res.status(201).json({
            success: true,
            message: 'Lab created successfully',
            data: { id: result.insertId, slug }
        });
    } catch (error) {
        console.error('Error creating lab:', error);
        res.status(500).json({ success: false, message: 'Error creating lab' });
    }
};

// Update lab
exports.updateLab = async (req, res) => {
    try {
        const { title, description, instructions, difficulty, duration, points, category_id } = req.body;
        const labId = req.params.id;

        const slug = title ? title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') : undefined;

        const updates = [];
        const values = [];

        if (title) { updates.push('title = ?'); values.push(title); }
        if (slug) { updates.push('slug = ?'); values.push(slug); }
        if (description !== undefined) { updates.push('description = ?'); values.push(description); }
        if (instructions !== undefined) { updates.push('instructions = ?'); values.push(instructions); }
        if (difficulty) { updates.push('difficulty = ?'); values.push(difficulty); }
        if (duration !== undefined) { updates.push('duration = ?'); values.push(duration); }
        if (points !== undefined) { updates.push('points = ?'); values.push(points); }
        if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }

        if (updates.length === 0) {
            return res.status(400).json({ success: false, message: 'No fields to update' });
        }

        values.push(labId);
        await db.query(`UPDATE labs SET ${updates.join(', ')} WHERE id = ?`, values);

        res.json({ success: true, message: 'Lab updated successfully' });
    } catch (error) {
        console.error('Error updating lab:', error);
        res.status(500).json({ success: false, message: 'Error updating lab' });
    }
};

// Delete lab
exports.deleteLab = async (req, res) => {
    try {
        await db.query('DELETE FROM labs WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Lab deleted successfully' });
    } catch (error) {
        console.error('Error deleting lab:', error);
        res.status(500).json({ success: false, message: 'Error deleting lab' });
    }
};

// Toggle publish
exports.togglePublish = async (req, res) => {
    try {
        const [labs] = await db.query('SELECT is_published FROM labs WHERE id = ?', [req.params.id]);

        if (labs.length === 0) {
            return res.status(404).json({ success: false, message: 'Lab not found' });
        }

        const newStatus = !labs[0].is_published;
        await db.query('UPDATE labs SET is_published = ? WHERE id = ?', [newStatus, req.params.id]);

        res.json({
            success: true,
            message: newStatus ? 'Lab published' : 'Lab unpublished',
            is_published: newStatus
        });
    } catch (error) {
        console.error('Error toggling publish:', error);
        res.status(500).json({ success: false, message: 'Error toggling publish status' });
    }
};

// Get published labs (public)
exports.getPublishedLabs = async (req, res) => {
    try {
        const [labs] = await db.query(`
            SELECT l.id, l.title, l.slug, l.description, l.difficulty, l.duration, l.points, cat.name as category_name
            FROM labs l
            LEFT JOIN categories cat ON l.category_id = cat.id
            WHERE l.is_published = TRUE
            ORDER BY l.created_at DESC
        `);
        res.json({ success: true, data: labs });
    } catch (error) {
        console.error('Error fetching labs:', error);
        res.status(500).json({ success: false, message: 'Error fetching labs' });
    }
};
