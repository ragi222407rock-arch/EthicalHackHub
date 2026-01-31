/**
 * File Manager Controller
 * Handles all file operations (browse, read, write, delete, rename)
 */

const fs = require('fs').promises;
const path = require('path');
const fsSync = require('fs');

// Base directory (website root)
const BASE_DIR = path.join(__dirname, '../../../');

/**
 * Get list of files and folders in a directory
 */
const browseFiles = async (req, res) => {
    try {
        const { dir = '' } = req.query;
        const targetDir = path.join(BASE_DIR, dir);

        // Security check: prevent directory traversal
        if (!targetDir.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if directory exists
        if (!fsSync.existsSync(targetDir)) {
            return res.status(404).json({
                success: false,
                message: 'Directory not found'
            });
        }

        // Read directory contents
        const items = await fs.readdir(targetDir, { withFileTypes: true });

        const files = [];
        const folders = [];

        for (const item of items) {
            const itemPath = path.join(targetDir, item.name);
            const stats = await fs.stat(itemPath);

            const fileInfo = {
                name: item.name,
                path: path.relative(BASE_DIR, itemPath),
                isDirectory: item.isDirectory(),
                size: stats.size,
                modified: stats.mtime,
                extension: path.extname(item.name)
            };

            if (item.isDirectory()) {
                folders.push(fileInfo);
            } else {
                files.push(fileInfo);
            }
        }

        res.json({
            success: true,
            currentPath: dir,
            folders: folders.sort((a, b) => a.name.localeCompare(b.name)),
            files: files.sort((a, b) => a.name.localeCompare(b.name))
        });

    } catch (error) {
        console.error('Browse files error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to browse files',
            error: error.message
        });
    }
};

/**
 * Read file content
 */
const readFile = async (req, res) => {
    try {
        const { file } = req.query;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: 'File path required'
            });
        }

        const filePath = path.join(BASE_DIR, file);

        // Security check
        if (!filePath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if file exists
        if (!fsSync.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        // Read file content
        const content = await fs.readFile(filePath, 'utf-8');
        const stats = await fs.stat(filePath);

        res.json({
            success: true,
            file: file,
            content: content,
            size: stats.size,
            modified: stats.mtime,
            extension: path.extname(file)
        });

    } catch (error) {
        console.error('Read file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to read file',
            error: error.message
        });
    }
};

/**
 * Write/Update file content
 */
const writeFile = async (req, res) => {
    try {
        const { file, content } = req.body;

        if (!file || content === undefined) {
            return res.status(400).json({
                success: false,
                message: 'File path and content required'
            });
        }

        const filePath = path.join(BASE_DIR, file);

        // Security check
        if (!filePath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Create backup before writing
        if (fsSync.existsSync(filePath)) {
            const backupPath = filePath + '.backup';
            await fs.copyFile(filePath, backupPath);
        }

        // Write file
        await fs.writeFile(filePath, content, 'utf-8');

        res.json({
            success: true,
            message: 'File saved successfully',
            file: file
        });

    } catch (error) {
        console.error('Write file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save file',
            error: error.message
        });
    }
};

/**
 * Delete file or folder
 */
const deleteFile = async (req, res) => {
    try {
        const { file } = req.body;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: 'File path required'
            });
        }

        const filePath = path.join(BASE_DIR, file);

        // Security check
        if (!filePath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if exists
        if (!fsSync.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        const stats = await fs.stat(filePath);

        if (stats.isDirectory()) {
            await fs.rmdir(filePath, { recursive: true });
        } else {
            await fs.unlink(filePath);
        }

        res.json({
            success: true,
            message: 'Deleted successfully',
            file: file
        });

    } catch (error) {
        console.error('Delete file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete',
            error: error.message
        });
    }
};

/**
 * Rename file or folder
 */
const renameFile = async (req, res) => {
    try {
        const { oldPath, newName } = req.body;

        if (!oldPath || !newName) {
            return res.status(400).json({
                success: false,
                message: 'Old path and new name required'
            });
        }

        const oldFilePath = path.join(BASE_DIR, oldPath);
        const newFilePath = path.join(path.dirname(oldFilePath), newName);

        // Security check
        if (!oldFilePath.startsWith(BASE_DIR) || !newFilePath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if old file exists
        if (!fsSync.existsSync(oldFilePath)) {
            return res.status(404).json({
                success: false,
                message: 'File not found'
            });
        }

        // Check if new name already exists
        if (fsSync.existsSync(newFilePath)) {
            return res.status(409).json({
                success: false,
                message: 'File with this name already exists'
            });
        }

        await fs.rename(oldFilePath, newFilePath);

        res.json({
            success: true,
            message: 'Renamed successfully',
            newPath: path.relative(BASE_DIR, newFilePath)
        });

    } catch (error) {
        console.error('Rename file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to rename',
            error: error.message
        });
    }
};

/**
 * Create new file
 */
const createFile = async (req, res) => {
    try {
        const { dir, fileName, content = '' } = req.body;

        if (!fileName) {
            return res.status(400).json({
                success: false,
                message: 'File name required'
            });
        }

        const filePath = path.join(BASE_DIR, dir || '', fileName);

        // Security check
        if (!filePath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if already exists
        if (fsSync.existsSync(filePath)) {
            return res.status(409).json({
                success: false,
                message: 'File already exists'
            });
        }

        await fs.writeFile(filePath, content, 'utf-8');

        res.json({
            success: true,
            message: 'File created successfully',
            file: path.relative(BASE_DIR, filePath)
        });

    } catch (error) {
        console.error('Create file error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create file',
            error: error.message
        });
    }
};

/**
 * Create new folder
 */
const createFolder = async (req, res) => {
    try {
        const { dir, folderName } = req.body;

        if (!folderName) {
            return res.status(400).json({
                success: false,
                message: 'Folder name required'
            });
        }

        const folderPath = path.join(BASE_DIR, dir || '', folderName);

        // Security check
        if (!folderPath.startsWith(BASE_DIR)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Check if already exists
        if (fsSync.existsSync(folderPath)) {
            return res.status(409).json({
                success: false,
                message: 'Folder already exists'
            });
        }

        await fs.mkdir(folderPath, { recursive: true });

        res.json({
            success: true,
            message: 'Folder created successfully',
            folder: path.relative(BASE_DIR, folderPath)
        });

    } catch (error) {
        console.error('Create folder error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create folder',
            error: error.message
        });
    }
};

module.exports = {
    browseFiles,
    readFile,
    writeFile,
    deleteFile,
    renameFile,
    createFile,
    createFolder
};
