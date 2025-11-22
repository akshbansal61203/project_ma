const express = require("express");
require("dotenv").config();

const habitRoutes = require("./routes/habitRoutes");

const app = express();
app.use(express.json());

app.use("/api", habitRoutes);

// Global error handling
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
});

module.exports = app;
