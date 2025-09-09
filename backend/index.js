require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeDatabase } = require('./models');

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Initialize database tables
initializeDatabase();

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Indian Handmade Materials Ecommerce API',
    version: '1.0.0',
    status: 'Running'
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
