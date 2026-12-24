const { Pool } = require("pg");

console.log("Database Name:", process.env.DB_NAME);

const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: "store_rating_db",
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT || 5432),
});

pool.on("connect", () => {
    console.log("PostgreSQL connected successfully");
});

pool.on("error", (error) => {
    console.error("PostgreSQL pool error:", error.message);
});

module.exports = pool;