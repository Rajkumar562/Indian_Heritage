import express from 'express';
import productController from '../controllers/productController.js';

const router = express.Router();

// GET /api/products - Get all products
router.get('/', productController.getAll);

// GET /api/products/:id - Get product by ID
router.get('/:id', productController.getById);

// POST /api/products - Create new product
router.post('/', productController.create);

module.exports = router;
