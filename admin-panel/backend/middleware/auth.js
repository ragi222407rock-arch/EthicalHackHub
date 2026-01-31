/**
 * Authentication Middleware
 * Verifies JWT token and protects routes
 */

const jwt = require('jsonwebtoken');

/**
 * IP Whitelist Configuration
 * IMPORTANT: Add your IP addresses here
 * To find your IP: Visit https://whatismyipaddress.com/
 */
const ALLOWED_IPS = [
    '127.0.0.1',           // Localhost
    '::1',                 // IPv6 localhost
    '157.48.104.209',      // Your IP address
];

/**
 * IP Whitelist Middleware
 * Only allows access from whitelisted IP addresses
 */
const checkIP = (req, res, next) => {
    // Get client IP address
    const clientIP = req.ip ||
        req.connection.remoteAddress ||
        req.socket.remoteAddress ||
        (req.connection.socket ? req.connection.socket.remoteAddress : null);

    // Clean IP (remove IPv6 prefix if present)
    const cleanIP = clientIP.replace(/^::ffff:/, '');

    // Check if IP is whitelisted
    const isAllowed = ALLOWED_IPS.some(allowedIP => {
        return cleanIP === allowedIP || clientIP === allowedIP;
    });

    if (!isAllowed) {
        console.log(`🚫 Blocked access from IP: ${cleanIP}`);
        return res.status(403).json({
            success: false,
            message: 'Access denied. Your IP address is not authorized.',
            ip: cleanIP
        });
    }

    console.log(`✅ Allowed access from IP: ${cleanIP}`);
    next();
};

/**
 * Verify JWT Token Middleware
 * Checks if valid token exists in Authorization header
 */
const verifyToken = (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Add user info to request
        req.user = decoded;
        next();

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired. Please login again.'
            });
        }

        return res.status(403).json({
            success: false,
            message: 'Invalid token.'
        });
    }
};

/**
 * Role-Based Access Control
 * Check if user has required role
 */
const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({
                success: false,
                message: 'Access denied.'
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission to access this resource.'
            });
        }

        next();
    };
};

/**
 * Rate Limiting for Login Attempts
 * Prevents brute force attacks
 */
const loginAttempts = new Map();

const rateLimitLogin = (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 minutes
    const maxAttempts = 5;

    if (!loginAttempts.has(ip)) {
        loginAttempts.set(ip, { count: 1, resetTime: now + windowMs });
        return next();
    }

    const attempts = loginAttempts.get(ip);

    if (now > attempts.resetTime) {
        // Reset after time window
        loginAttempts.set(ip, { count: 1, resetTime: now + windowMs });
        return next();
    }

    if (attempts.count >= maxAttempts) {
        const remainingTime = Math.ceil((attempts.resetTime - now) / 1000 / 60);
        return res.status(429).json({
            success: false,
            message: `Too many login attempts. Please try again in ${remainingTime} minutes.`
        });
    }

    attempts.count++;
    loginAttempts.set(ip, attempts);
    next();
};

module.exports = {
    verifyToken,
    checkRole,
    checkIP,
    rateLimitLogin
};
