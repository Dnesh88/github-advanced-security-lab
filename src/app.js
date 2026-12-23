const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = 3000;

app.use(express.static("public"));

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

// INTENTIONALLY VULNERABLE: SQL Injection
app.get("/search", async (req, res) => {
    const searchTerm = req.query.term;

    const query =
        "SELECT * FROM products WHERE name = '" +
        searchTerm + "'";

    try {
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (error) {
        res.status(500).send("Database error");
    }
});

app.listen(port, () => {
    console.log(`Lab application running on port ${port}`);
});
