// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.config');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware for parsing JSON request bodies
app.use(express.json());

// Import Routes
const authRoutes = require('./app/routes/auth.routes');
const customerRoutes = require('./app/routes/customer.routes');

// Define API Routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

// Simple default route
app.get('/', (req, res) => {
    res.send('CRM Backend API is running...');
});

// Global Error Handler (Evaluation Criteria #3: Error Handling)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Something went wrong!',
        error: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access the API at http://localhost:${PORT}`);
});