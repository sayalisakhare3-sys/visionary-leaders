const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  deleteCategory,
} = require("../controllers/categoryController");

const protect = require("../middleware/authMiddleware");

/* ================= PUBLIC ROUTES ================= */

// Get all categories
router.get(
  "/",
  getCategories
);

/* ================= PROTECTED ROUTES ================= */

// Create category
router.post(
  "/",
  protect,
  createCategory
);

// Delete category
router.delete(
  "/:id",
  protect,
  deleteCategory
);

module.exports = router;