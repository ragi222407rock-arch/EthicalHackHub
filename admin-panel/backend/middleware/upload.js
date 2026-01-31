const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directories exist
const uploadDirs = ['courses', 'blogs', 'labs', 'documents', 'media'];
uploadDirs.forEach(dir => {
    const dirPath = path.join(__dirname, '../../uploads', dir);
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
});

// Storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Determine folder based on upload type
        let folder = 'media';
        if (req.body.type === 'course' || req.path.includes('course')) {
            folder = 'courses';
        } else if (req.body.type === 'blog' || req.path.includes('blog')) {
            folder = 'blogs';
        } else if (req.body.type === 'lab' || req.path.includes('lab')) {
            folder = 'labs';
        } else if (file.mimetype.includes('pdf') || file.mimetype.includes('document')) {
            folder = 'documents';
        }

        const uploadPath = path.join(__dirname, '../../uploads', folder);
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        // Generate unique filename with timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
});

// File filter - allowed types
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif',
        'image/webp',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain',
        'text/markdown'
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Allowed: JPG, PNG, GIF, WEBP, PDF, DOC, DOCX, TXT, MD'), false);
    }
};

// Multer upload instance
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB max
    }
});

// Single file upload
const uploadSingle = upload.single('file');

// Multiple files upload (max 5)
const uploadMultiple = upload.array('files', 5);

// Thumbnail upload specifically
const uploadThumbnail = upload.single('thumbnail');

module.exports = {
    upload,
    uploadSingle,
    uploadMultiple,
    uploadThumbnail
};
