const prisma = require("../config/prisma");

/* ================= CREATE CATEGORY ================= */
const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        success: false,
        message: "Name and slug are required",
      });
    }

    // Check existing category
    const existing =
      await prisma.category.findUnique({
        where: {
          slug,
        },
      });

    if (existing) {
      return res.status(409).json({
        success: false,
        message:
          "Category already exists",
      });
    }

    // Create category
    const category =
      await prisma.category.create({
        data: {
          name,
          slug,
          description,
        },
      });

    return res.status(201).json({
      success: true,
      message:
        "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.error(
      "CREATE CATEGORY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET CATEGORIES ================= */
const getCategories = async (req, res) => {
  try {
    const categories =
      await prisma.category.findMany({
        orderBy: {
          id: "desc",
        },
      });

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error(
      "GET CATEGORY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE CATEGORY ================= */
const deleteCategory = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category =
      await prisma.category.findUnique({
        where: {
          id,
        },
      });

    if (!category) {
      return res.status(404).json({
        success: false,
        message:
          "Category not found",
      });
    }

    await prisma.category.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message:
        "Category deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE CATEGORY ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createCategory,
  getCategories,
  deleteCategory,
};