const prisma = require("../config/prisma");
/* ===============================
   CREATE NEWS
=============================== */
const createNews = async (req, res) => {
  try {
    const {
      title,
      content,
      image,
      category,
      author,
    } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message:
          "Title and content are required",
      });
    }

    const news = await prisma.news.create({
      data: {
        title,
        content,
        image,
        category,
        author,
      },
    });

    return res.status(201).json({
      success: true,
      data: news,
    });
  } catch (error) {
    console.error("CREATE NEWS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL NEWS
=============================== */
const getNews = async (req, res) => {
  try {
    const news = await prisma.news.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: news.length,
      data: news,
    });
  } catch (error) {
    console.error("GET NEWS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET SINGLE NEWS
=============================== */
const getNewsById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const news = await prisma.news.findUnique({
      where: {
        id,
      },
    });

    if (!news) {
      return res.status(404).json({
        success: false,
        message: "News not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: news,
    });
  } catch (error) {
    console.error("GET NEWS BY ID ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   UPDATE NEWS
=============================== */
const updateNews = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingNews =
      await prisma.news.findUnique({
        where: {
          id,
        },
      });

    if (!existingNews) {
      return res.status(404).json({
        success: false,
        message: "News not found",
      });
    }

    const updatedNews =
      await prisma.news.update({
        where: {
          id,
        },
        data: req.body,
      });

    return res.status(200).json({
      success: true,
      data: updatedNews,
    });
  } catch (error) {
    console.error("UPDATE NEWS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   DELETE NEWS
=============================== */
const deleteNews = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingNews =
      await prisma.news.findUnique({
        where: {
          id,
        },
      });

    if (!existingNews) {
      return res.status(404).json({
        success: false,
        message: "News not found",
      });
    }

    await prisma.news.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message:
        "News deleted successfully",
    });
  } catch (error) {
    console.error("DELETE NEWS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createNews,
  getNews,
  getNewsById,
  updateNews,
  deleteNews,
};