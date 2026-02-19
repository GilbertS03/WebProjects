const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: +process.env.DB_CONNECTION_LIMIT || 10,
    queueLimit: +process.env.DB_QUEUE_LIMIT || 0
});

module.exports = pool;
