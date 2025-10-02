// 1. Import required modules
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Import Route Handlers
// This is where we import the routes defined in retail-api/routes/dataRoutes.js
const dataRoutes = require('./routes/dataRoutes');

// Load environment variables from .env file
dotenv.config();

// 2. Initialize the Express application
const app = express();

// 3. Define the port. Use the environment variable PORT, or default to 5000.
const PORT = process.env.PORT || 5000;

// 4. Middleware setup
// Enable CORS (Cross-Origin Resource Sharing) to allow the React frontend to communicate with this API
app.use(cors()); 

// Middleware to parse incoming JSON payloads (for POST requests)
app.use(express.json());

// 5. Route Integration
// Every route defined in dataRoutes will be prefixed with /api/data
app.use('/api/data', dataRoutes);

// 6. Basic Test Route
// This is a simple route to verify the server is running.
app.get('/', (req, res) => {
    // Send a JSON response
    res.json({ 
        message: "Smart Retail API is running successfully!",
        environment: process.env.NODE_ENV || 'development'
    });
});

// 7. Start the Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Access at: http://localhost:${PORT}`);
});
