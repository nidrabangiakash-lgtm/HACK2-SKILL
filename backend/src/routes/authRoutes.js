const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { authMiddleware } = require("../middleware/auth");
const {
    validateUserRegistration,
    validateUserLogin,
    validateLanguageUpdate,
} = require("../utils/validators");

console.log("✅ Auth Routes Loaded");

// Base Path: /api/v1/auth

// TEST ROUTE: GET /api/v1/auth/ping
router.get("/ping", (req, res) => {
    res.json({ message: "Auth route is reachable" });
});

// REGISTER: POST /api/v1/auth/register
router.post(
    "/register",
    validateUserRegistration,
    authController.register
);

// LOGIN: POST /api/v1/auth/login
router.post(
    "/login",
    validateUserLogin,
    authController.login
);

// GET ME: GET /api/v1/auth/me
router.get(
    "/me",
    authMiddleware,
    authController.getMe
);

// UPDATE LANGUAGE: PATCH /api/v1/auth/language
router.patch(
    "/language",
    authMiddleware,
    validateLanguageUpdate,
    authController.updateLanguage
);

module.exports = router;
