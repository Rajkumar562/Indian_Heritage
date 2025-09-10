import ProductModel from '../models/Product.js';

const productController = {
  // GET /api/products
  getAll: async (req, res) => {
    try {
      const products = await ProductModel.findAll();
      
      res.json({
        success: true,
        message: 'Products retrieved successfully',
        data: products,
        count: products.length,
      });
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch products',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
      });
    }
  },

  // GET /api/products/:id
  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await ProductModel.findById(id);
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found',
        });
      }

      res.json({
        success: true,
        message: 'Product retrieved successfully',
        data: product,
      });
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch product',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
      });
    }
  },

  // POST /api/products
  create: async (req, res) => {
    try {
      const { name, price, categoryId } = req.body;

      // Basic validation
      if (!name || !price) {
        return res.status(400).json({
          success: false,
          message: 'Name and price are required',
        });
      }

      const product = await ProductModel.create({
        name,
        price,
        categoryId,
      });

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product,
      });
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create product',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error',
      });
    }
  },
};

module.exports = productController;
