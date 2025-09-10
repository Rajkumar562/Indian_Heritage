import express from 'express';
import productRoutes from './productRoutes.js';

const router = express.Router();

// API routes
router.use('/products', productRoutes);

// Health check for API
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
