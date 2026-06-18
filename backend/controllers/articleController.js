const prisma = require("../config/prisma");

/* ================= CREATE ARTICLE ================= */
const createArticle = async (req, res) => {
  try {
    const {
      title,
      slug,
      summary,
      content,
      seoTitle,
      seoDescription,
      tags,
      status,
      featured,
      scheduledPublishDate,
      categoryId,
      authorId,
    } = req.body;

    if (!title || !slug || !categoryId || !authorId) {
      return res.status(400).json({
        success: false,
        message: "Title, slug, categoryId and authorId are required",
      });
    }

    let publishDate = null;

    if (status === "published") {
      publishDate = new Date();
    }

    // SAFE TAG PARSING
    let parsedTags = [];
    try {
      parsedTags = tags ? JSON.parse(tags) : [];
      if (!Array.isArray(parsedTags)) parsedTags = [];
    } catch {
      parsedTags = [];
    }

    const article = await prisma.article.create({
      data: {
        title,
        slug,
        summary: summary || "",
        content: content || "",
        seoTitle: seoTitle || "",
        seoDescription: seoDescription || "",

        tags: parsedTags,

        status: status || "draft",
        featured: featured === "true" || featured === true,

        publishDate,

        scheduledPublishDate:
          status === "scheduled" && scheduledPublishDate
            ? new Date(scheduledPublishDate)
            : null,

        featuredImage: req.file
          ? `/uploads/articles/${req.file.filename}`
          : "/placeholder.jpg",

        categoryId: Number(categoryId),
        authorId: Number(authorId),
      },
      include: {
        category: true,
        author: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("CREATE ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL ARTICLES ================= */
const getArticles = async (req, res) => {
  try {
    const { search = "", status = "" } = req.query;

    const articles = await prisma.article.findMany({
      where: {
        AND: [
          status
            ? { status }
            : {},

          search
            ? {
                OR: [
                  {
                    title: {
                      contains: search,
                      mode: "insensitive",
                    },
                  },
                  {
                    summary: {
                      contains: search,
                      mode: "insensitive",
                    },
                  },
                ],
              }
            : {},
        ],
      },

      include: {
        category: true,
        author: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      data: articles,
    });
  } catch (error) {
    console.error("GET ARTICLES ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET SINGLE ARTICLE ================= */
const getArticleById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid article id",
      });
    }

    const article = await prisma.article.findUnique({
      where: { id },
      include: {
        category: true,
        author: true,
      },
    });

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Article not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("GET ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE ARTICLE ================= */
const updateArticle = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid article id",
      });
    }

    const updateData = { ...req.body };

    if (req.file) {
      updateData.featuredImage = `/uploads/articles/${req.file.filename}`;
    }

    // SAFE TAGS
    if (updateData.tags) {
      try {
        updateData.tags = JSON.parse(updateData.tags);
        if (!Array.isArray(updateData.tags)) updateData.tags = [];
      } catch {
        updateData.tags = [];
      }
    }

    if (updateData.categoryId) {
      updateData.categoryId = Number(updateData.categoryId);
    }

    if (updateData.authorId) {
      updateData.authorId = Number(updateData.authorId);
    }

    if (updateData.status === "published") {
      updateData.publishDate = new Date();
      updateData.scheduledPublishDate = null;
    }

    if (
      updateData.status === "scheduled" &&
      updateData.scheduledPublishDate
    ) {
      updateData.scheduledPublishDate = new Date(
        updateData.scheduledPublishDate
      );
    }

    const article = await prisma.article.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
        author: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("UPDATE ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE ARTICLE ================= */
const deleteArticle = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Invalid article id",
      });
    }

    await prisma.article.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Article deleted successfully",
    });
  } catch (error) {
    console.error("DELETE ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= SCHEDULED ARTICLES ================= */
const getScheduledArticles = async (req, res) => {
  try {
    const articles = await prisma.article.findMany({
      where: { status: "scheduled" },
      include: {
        category: true,
        author: true,
      },
      orderBy: {
        scheduledPublishDate: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      data: articles,
    });
  } catch (error) {
    console.error("GET SCHEDULED ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= PUBLISH NOW ================= */
const publishArticleNow = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const article = await prisma.article.update({
      where: { id },
      data: {
        status: "published",
        publishDate: new Date(),
        scheduledPublishDate: null,
      },
    });

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("PUBLISH ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= ARCHIVE ================= */
const archiveArticle = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const article = await prisma.article.update({
      where: { id },
      data: {
        status: "archived",
      },
    });

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("ARCHIVE ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
  getScheduledArticles,
  publishArticleNow,
  archiveArticle,
};