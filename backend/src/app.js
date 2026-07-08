const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

// Load environment variables
require("dotenv").config();

// Import routes
const authRoutes = require("./routes/authRoutes");
const recordsRoutes = require("./routes/recordsRoutes");
const remindersRoutes = require("./routes/remindersRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");

// Import middleware
const errorHandler = require("./middleware/errorHandler");

const app = express();

/* =========================
   SECURITY & MIDDLEWARE
========================= */
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
    })
);

// CORS – LOCAL ONLY (Hackathon compliant)
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:3000",
        credentials: true,
    })
);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads (local files only)
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Debug middleware to log requests
app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.path}`);
    next();
});

/* =========================
   HEALTH CHECK
========================= */
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MEDIMITRA Backend API is running",
        mode: "LOCAL ONLY",
        version: "v1",
        timestamp: new Date().toISOString(),
    });
});

/* =========================
   API ROUTES
========================= */
// Mount routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/records", recordsRoutes);
app.use("/api/v1/reminders", remindersRoutes);
app.use("/api/v1/emergency", emergencyRoutes);

/* =========================
   404 HANDLER
========================= */
app.use((req, res) => {
    console.log(`[404] Route not found: ${req.method} ${req.path}`);
    res.status(404).json({
        success: false,
        error: "Route not found",
    });
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */
app.use(errorHandler);

module.exports = app;
