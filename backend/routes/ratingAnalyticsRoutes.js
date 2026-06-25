const express = require("express");
const router = express.Router();
const prisma = require("../config/prisma");

router.get("/", async (req, res) => {
  try {
    const ratings = await prisma.magazineRating.findMany({
      include: {
        magazine: true,
      },
    });

    const grouped = {};

    ratings.forEach((rating) => {
      const magId = rating.magazineId;

      if (!grouped[magId]) {
        grouped[magId] = {
          magazineId: magId,
          title: rating.magazine.title,
          ratings: [],
        };
      }

      grouped[magId].ratings.push(
        rating.rating
      );
    });

    const analytics = Object.values(
      grouped
    ).map((mag) => {
      const total =
        mag.ratings.length;

      const average =
        mag.ratings.reduce(
          (a, b) => a + b,
          0
        ) / total;

      const breakdown = {
        1: mag.ratings.filter(
          (r) => r === 1
        ).length,
        2: mag.ratings.filter(
          (r) => r === 2
        ).length,
        3: mag.ratings.filter(
          (r) => r === 3
        ).length,
        4: mag.ratings.filter(
          (r) => r === 4
        ).length,
        5: mag.ratings.filter(
          (r) => r === 5
        ).length,
      };

      return {
        ...mag,
        totalRatings: total,
        averageRating:
          average.toFixed(1),
        breakdown,
      };
    });

    analytics.sort(
      (a, b) =>
        b.averageRating -
        a.averageRating
    );

    res.json({
      success: true,
      data: analytics,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
    });
  }
});

module.exports = router;