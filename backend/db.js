require("dotenv").config();

const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

pool.connect()
    .then(client => {
        console.log("Connected to Neon PostgreSQL successfully!");
        client.release();
    })
    .catch(err => {
        console.log("Database connection failed:", err.message);
    });

module.exports = pool;