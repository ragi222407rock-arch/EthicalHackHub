/**
 * File Manager Routes
 * API endpoints for file operations
 */

const express = require('express');
const router = express.Router();
const { verifyToken, checkIP } = require('../middleware/auth');
const {
    browseFiles,
    readFile,
    writeFile,
    deleteFile,
    renameFile,
    createFile,
    createFolder
} = require('../controllers/fileManagerController');

// Apply authentication middleware to all routes
router.use(checkIP);
router.use(verifyToken);

// Browse files and folders
router.get('/browse', browseFiles);

// Read file content
router.get('/read', readFile);

// Write/Update file
router.post('/write', writeFile);

// Delete file or folder
router.delete('/delete', deleteFile);

// Rename file or folder
router.put('/rename', renameFile);

// Create new file
router.post('/create-file', createFile);

// Create new folder
router.post('/create-folder', createFolder);

module.exports = router;
