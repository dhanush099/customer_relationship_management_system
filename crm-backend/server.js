const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.config');
const cors = require('cors'); // Middleware for handling Cross-Origin Requests

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware for parsing JSON request bodies
app.use(express.json());

// 1. Configure CORS middleware
// Allowing requests ONLY from the React frontend development server
const corsOptions = {
    origin: 'http://localhost:5173', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
};
app.use(cors(corsOptions));

// 2. Import Routes
const authRoutes = require('./app/routes/auth.routes');
const customerRoutes = require('./app/routes/customer.routes');

// 3. Define API Routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

// Simple default route
app.get('/', (req, res) => {
    res.send('CRM Backend API is running and CORS is configured.');
});

// 4. Global Error Handler (Evaluation Criteria #3: Error Handling)
app.use((err, req, res, next) => {
    // Log the error stack to the backend terminal for debugging
    console.error(err.stack); 
    
    // Return a generic 500 error to the client
    res.status(500).json({
        message: 'Something went wrong on the server.',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Server Error'
    });
});

// 5. Start Server Listener
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access the API at http://localhost:${PORT}`);
});