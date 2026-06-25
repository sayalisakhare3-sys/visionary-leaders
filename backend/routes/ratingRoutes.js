const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/* ================= ADD RATING ================= */
router.post("/:magazineId", async (req, res) => {
  try {
    const { magazineId } = req.params;
    const { rating } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const newRating = await prisma.magazineRating.create({
      data: {
        magazineId: Number(magazineId),
        rating: Number(rating),
      },
    });

    res.json({
      success: true,
      data: newRating,
    });
  } catch (error) {
    console.error("Add Rating Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add rating",
    });
  }
});

/* ================= GET RATING ANALYTICS ================= */
router.get("/:magazineId", async (req, res) => {
  try {
    const { magazineId } = req.params;

    const ratings = await prisma.magazineRating.findMany({
      where: {
        magazineId: Number(magazineId),
      },
    });

    const totalRatings = ratings.length;

    const averageRating =
      totalRatings > 0
        ? ratings.reduce((sum, r) => sum + r.rating, 0) /
          totalRatings
        : 0;

    const breakdown = {
      1: ratings.filter((r) => r.rating === 1).length,
      2: ratings.filter((r) => r.rating === 2).length,
      3: ratings.filter((r) => r.rating === 3).length,
      4: ratings.filter((r) => r.rating === 4).length,
      5: ratings.filter((r) => r.rating === 5).length,
    };

    res.json({
      success: true,
      totalRatings,
      averageRating: Number(averageRating.toFixed(1)),
      breakdown,
    });
  } catch (error) {
    console.error("Get Rating Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch ratings",
    });
  }
});

/* ================= ADMIN ALL RATINGS ================= */
router.get("/", async (req, res) => {
  try {
    const ratings = await prisma.magazineRating.groupBy({
      by: ["magazineId"],
      _avg: {
        rating: true,
      },
      _count: {
        rating: true,
      },
    });

    res.json({
      success: true,
      data: ratings,
    });
  } catch (error) {
    console.error("Admin Ratings Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch rating analytics",
    });
  }
});

module.exports = router;