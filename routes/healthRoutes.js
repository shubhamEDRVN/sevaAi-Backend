const express = require('express');
const mongoose = require('mongoose');
const { logger } = require('../utils/errorHandler');

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  try {
    const healthCheck = {
      uptime: process.uptime(),
      message: 'Server is running',
      timestamp: Date.now(),
      status: 'OK',
      environment: process.env.NODE_ENV || 'development',
      version: process.env.npm_package_version || '1.0.0'
    };

    // Check database connection
    const dbState = mongoose.connection.readyState;
    const dbStatus = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };

    healthCheck.database = {
      status: dbStatus[dbState],
      connected: dbState === 1
    };

    // If database is not connected, return 503
    if (dbState !== 1) {
      return res.status(503).json({
        ...healthCheck,
        status: 'Service Unavailable',
        message: 'Database connection issue'
      });
    }

    res.status(200).json(healthCheck);
  } catch (error) {
    logger.error('Health check failed:', error);
    res.status(503).json({
      status: 'Service Unavailable',
      message: 'Health check failed',
      timestamp: Date.now()
    });
  }
});

// Ready check endpoint (for Kubernetes/Docker)
router.get('/ready', async (req, res) => {
  try {
    // Check if MongoDB is ready
    await mongoose.connection.db.admin().ping();
    
    res.status(200).json({
      status: 'Ready',
      message: 'Service is ready to handle requests',
      timestamp: Date.now()
    });
  } catch (error) {
    logger.error('Ready check failed:', error);
    res.status(503).json({
      status: 'Not Ready',
      message: 'Service is not ready',
      timestamp: Date.now()
    });
  }
});

// Live check endpoint
router.get('/live', (req, res) => {
  res.status(200).json({
    status: 'Alive',
    message: 'Service is alive',
    timestamp: Date.now()
  });
});

module.exports = router;
