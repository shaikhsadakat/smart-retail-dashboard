const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

// Load environment variables for database credentials
dotenv.config();

/**
 * Configuration for the MySQL connection pool.
 * Uses environment variables for security and portability.
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD, // This must be set securely in .env
    database: process.env.DB_DATABASE || 'retail_db', // Default DB name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

/**
 * Function to test the database connection upon server startup.
 */
const connectDB = async () => {
    try {
        await pool.getConnection(); // Attempt to get a connection from the pool
        console.log('✅ MySQL Database connected successfully!');
    } catch (error) {
        console.error('❌ MySQL Connection failed:', error.message);
        // Exit process if connection fails (critical failure)
        process.exit(1); 
    }
};

module.exports = {
    pool,
    connectDB,
};
