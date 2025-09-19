/**
 * C-panel Compatible Entry Point for IndoSaga Furniture E-commerce
 * This file serves as the main entry point for C-panel Node.js hosting
 */

// Load environment variables first
require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');

// Create Express app
const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS configuration for C-panel hosting
app.use(cors({
    origin: process.env.CLIENT_URL || true, // Allow all origins in development
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// ===================================
// STATIC FILE SERVING (CRITICAL FOR C-PANEL)
// ===================================

// Serve static files with absolute paths (C-panel requirement)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));

// Serve the React build files (for production)
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    
    // Handle React Router - serve index.html for all non-API routes
    app.get('*', (req, res, next) => {
        // Skip API routes
        if (req.path.startsWith('/api/')) {
            return next();
        }
        
        // Serve React app for all other routes
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
}

// ===================================
// LOGGING MIDDLEWARE
// ===================================
app.use((req, res, next) => {
    const start = Date.now();
    const requestPath = req.path;
    
    res.on('finish', () => {
        const duration = Date.now() - start;
        if (requestPath.startsWith('/api')) {
            console.log(`${req.method} ${requestPath} ${res.statusCode} in ${duration}ms`);
        }
    });
    
    next();
});

// ===================================
// DATABASE CONFIGURATION FOR C-PANEL
// ===================================

// Import database connection (will be created separately)
let db;
try {
    db = require('./server/db-cpanel.js');
    console.log('✅ C-panel database configuration loaded');
} catch (error) {
    console.log('⚠️  Falling back to standard database configuration');
    try {
        db = require('./server/db.js');
    } catch (fallbackError) {
        console.error('❌ Database configuration failed:', fallbackError.message);
    }
}

// ===================================
// API ROUTES REGISTRATION
// ===================================

// Import and register API routes
try {
    // Import existing route handlers
    const { registerCPanelRoutes } = require('./server/routes-cpanel.js');
    registerCPanelRoutes(app);
    console.log('✅ C-panel API routes registered');
} catch (error) {
    console.log('⚠️  Falling back to standard routes');
    try {
        // Fallback to existing routes
        const { registerRoutes } = require('./server/routes.ts');
        registerRoutes(app);
    } catch (fallbackError) {
        console.error('❌ Route registration failed:', fallbackError.message);
    }
}

// ===================================
// ERROR HANDLING MIDDLEWARE
// ===================================

// Global error handler
app.use((err, req, res, next) => {
    console.error('Application Error:', err);
    
    const status = err.status || err.statusCode || 500;
    const message = process.env.NODE_ENV === 'production' 
        ? 'Internal Server Error' 
        : err.message;
    
    res.status(status).json({ 
        success: false,
        error: message,
        ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
    });
});

// ===================================
// HEALTH CHECK ENDPOINT
// ===================================

app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
        database: db ? 'Connected' : 'Not Connected'
    });
});

// ===================================
// SERVER STARTUP
// ===================================

// Port configuration for C-panel (they handle port assignment)
const PORT = process.env.PORT || 3000;

// Start server
const server = app.listen(PORT, () => {
    console.log('==========================================');
    console.log('🚀 IndoSaga Furniture E-commerce Server');
    console.log('==========================================');
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🌐 Port: ${PORT}`);
    console.log(`💾 Database: ${db ? '✅ Connected' : '❌ Not Connected'}`);
    console.log(`📁 Static Files: ${path.join(__dirname, 'public')}`);
    console.log('==========================================');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        if (db && db.close) {
            db.close();
        }
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('✅ Server closed');
        if (db && db.close) {
            db.close();
        }
        process.exit(0);
    });
});

// Export app for testing purposes
module.exports = app;