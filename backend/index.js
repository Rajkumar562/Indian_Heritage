import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './models/index.js';
import apiRoutes from './routes/index.js';

// Configure environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Initialize database connection
initializeDatabase();

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Indian Handmade Materials Ecommerce API',
    version: '1.0.0',
    status: 'Running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api', require('./routes'));

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📱 Health check: http://localhost:${port}/api/health`);
  console.log(`🛍️  Products API: http://localhost:${port}/api/products`);
});
