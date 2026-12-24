const express = require("express");

const {
    submitRating,
    getMyRatings
} = require("../controllers/ratingController");

const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Get logged-in user's ratings
router.get(
    "/mine",
    authenticateToken,
    authorizeRoles("NORMAL_USER"),
    getMyRatings
);

// Submit or update rating
router.post(
    "/",
    authenticateToken,
    authorizeRoles("NORMAL_USER"),
    submitRating
);

module.exports = router;