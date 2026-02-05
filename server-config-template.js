// Template: server.js or index.js for MERN Azure Deployment
// Copy this as a starting point for your backend server

const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ==================== CORS Configuration ====================
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  process.env.REACT_APP_API_URL || 'https://your-app-name.azurewebsites.net'
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ==================== Middleware ====================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== MongoDB Connection ====================
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();

// ==================== Example API Routes ====================
// Replace these with your actual routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

app.get('/api/config', (req, res) => {
  res.json({
    environment: process.env.NODE_ENV,
    apiUrl: process.env.REACT_APP_API_URL
  });
});

// ==================== Import Your Routes ====================
// Example: 
// const userRoutes = require('./routes/users');
// const productRoutes = require('./routes/products');
// app.use('/api/users', userRoutes);
// app.use('/api/products', productRoutes);

// ==================== Serve React Static Files ====================
// This must come after all API routes
if (process.env.NODE_ENV === 'production') {
  // Serve static files from the React app build folder
  app.use(express.static(path.join(__dirname, 'client/build')));

  // Handle all other routes by serving React's index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build/index.html'));
  });
}

// ==================== Error Handling ====================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'production' ? undefined : err.message
  });
});

// ==================== Start Server ====================
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

module.exports = app;
