
const express = require("express");

const router = express.Router();

const {
    login,
    register,
    forgotPassword,
    resetPassword,
    changePassword,
    updateProfile
} = require("../controllers/authController");

const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Register
router.post(
    "/register",
    register
);

// Login
router.post(
    "/login",
    login
);

// Forgot Password
router.post(
    "/forgot-password",
    forgotPassword
);

// Reset Password
router.post(
    "/reset-password/:token",
    resetPassword
);

// Update Profile
router.put(
    "/profile",
    authenticateToken,
    updateProfile
);

// Change Password
router.put(
    "/change-password",
    authenticateToken,
    changePassword
);

module.exports = router;
