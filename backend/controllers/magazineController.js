const prisma = require("../config/prisma");

/* ================= CREATE MAGAZINE ================= */
const createMagazine = async (req, res) => {
  try {
    const {
      title,
      slug,
      edition,
      description,
      categoryId,
      featured,
      status,
      scheduledPublishDate,
    } = req.body;

    if (!title || !slug || !edition || !categoryId) {
      return res.status(400).json({
        success: false,
        message: "Title, slug, edition and category are required",
      });
    }

    // Check existing slug
    const existingMagazine = await prisma.magazine.findUnique({
      where: { slug },
    });

    if (existingMagazine) {
      return res.status(409).json({
        success: false,
        message: "Magazine with this slug already exists",
      });
    }

    let coverImage = "";
    let pdfUrl = "";

    if (req.files?.coverImage?.length > 0) {
      coverImage = `/uploads/covers/${req.files.coverImage[0].filename}`;
    }

    if (req.files?.pdf?.length > 0) {
      pdfUrl = `/uploads/magazines/${req.files.pdf[0].filename}`;
    }

    /* ================= FIX: ENUM HANDLING ================= */
    let finalStatus = "DRAFT";
    let finalPublishDate = null;
    let finalScheduledDate = null;

    if (status === "published") {
      finalStatus = "PUBLISHED";
      finalPublishDate = new Date();
    }

    if (status === "scheduled" && scheduledPublishDate) {
      finalStatus = "SCHEDULED";
      finalScheduledDate = new Date(scheduledPublishDate);
    }

    const magazine = await prisma.magazine.create({
      data: {
        title,
        slug,
        edition,
        description,
        categoryId: Number(categoryId),
        featured: featured === "true" || featured === true,
        status: finalStatus,
        publishDate: finalPublishDate,
        scheduledPublishDate: finalScheduledDate,
        coverImage,
        pdfUrl,
      },
      include: {
        category: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: magazine,
    });
  } catch (error) {
    console.error("CREATE MAGAZINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL MAGAZINES ================= */
const getMagazines = async (req, res) => {
  try {
    const { categoryId } = req.query;

    let filter = {
      status: "PUBLISHED",
    };

    if (categoryId) {
      filter.categoryId = Number(categoryId);
    }

    const magazines = await prisma.magazine.findMany({
      where: filter,
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: magazines.length,
      data: magazines,
    });
  } catch (error) {
    console.error("GET MAGAZINES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET SINGLE MAGAZINE ================= */
const getMagazineById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const magazine = await prisma.magazine.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!magazine) {
      return res.status(404).json({
        success: false,
        message: "Magazine not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: magazine,
    });
  } catch (error) {
    console.error("GET MAGAZINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE MAGAZINE ================= */
const updateMagazine = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const updateData = {
      ...req.body,
    };

    if (req.files?.coverImage?.length > 0) {
      updateData.coverImage =
        `/uploads/covers/${req.files.coverImage[0].filename}`;
    }

    if (req.files?.pdf?.length > 0) {
      updateData.pdfUrl =
        `/uploads/magazines/${req.files.pdf[0].filename}`;
    }

    if (updateData.categoryId) {
      updateData.categoryId = Number(updateData.categoryId);
    }

    /* ================= ENUM FIX ================= */
    if (updateData.status === "published") {
      updateData.status = "PUBLISHED";
      updateData.publishDate = new Date();
      updateData.scheduledPublishDate = null;
    }

    if (updateData.status === "scheduled") {
      updateData.status = "SCHEDULED";
    }

    if (updateData.status === "draft") {
      updateData.status = "DRAFT";
    }

    const updatedMagazine = await prisma.magazine.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: updatedMagazine,
    });
  } catch (error) {
    console.error("UPDATE MAGAZINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE MAGAZINE ================= */
const deleteMagazine = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.magazine.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Magazine deleted successfully",
    });
  } catch (error) {
    console.error("DELETE MAGAZINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createMagazine,
  getMagazines,
  getMagazineById,
  updateMagazine,
  deleteMagazine,
};