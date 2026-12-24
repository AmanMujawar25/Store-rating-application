const { Pool } = require("pg");

const isProduction = process.env.NODE_ENV === "production";

console.log("NODE_ENV:", process.env.NODE_ENV);
console.log(
    "DATABASE_URL available:",
    Boolean(process.env.DATABASE_URL)
);

const pool = new Pool(
    process.env.DATABASE_URL
        ? {
            connectionString: process.env.DATABASE_URL,
            ssl: isProduction
                ? { rejectUnauthorized: false }
                : false
        }
        : {
            user: process.env.DB_USER || "postgres",
            host: process.env.DB_HOST || "localhost",
            database: process.env.DB_NAME || "store_rating_db",
            password: process.env.DB_PASSWORD,
            port: Number(process.env.DB_PORT || 5432)
        }
);

pool.on("connect", () => {
    console.log("PostgreSQL connected successfully");
});

pool.on("error", (error) => {
    console.error("PostgreSQL pool error:", error.message);
});

module.exports = pool;