const express = require("express");
const router = express.Router();

const uploadMagazine = require("../middleware/uploadMagazine");
const protect = require("../middleware/authMiddleware");

const {
  createMagazine,
  getMagazines,
  getMagazineById,
  updateMagazine,
  deleteMagazine,
} = require("../controllers/magazineController");

/* ================= MULTER FIELDS ================= */
const magazineUploadFields = uploadMagazine.fields([
  {
    name: "coverImage",
    maxCount: 1,
  },
  {
    name: "pdf",
    maxCount: 1,
  },
]);

/* ================= PUBLIC ROUTES ================= */

// Get all magazines
router.get(
  "/",
  getMagazines
);

// Get single magazine
router.get(
  "/:id",
  getMagazineById
);

/* ================= PROTECTED ROUTES ================= */

// Create magazine
router.post(
  "/",
  protect,
  magazineUploadFields,
  createMagazine
);

// Update magazine
router.put(
  "/:id",
  protect,
  magazineUploadFields,
  updateMagazine
);

// Delete magazine
router.delete(
  "/:id",
  protect,
  deleteMagazine
);

module.exports = router;