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

    let parsedTags = [];
    try {
      parsedTags = tags ? JSON.parse(tags) : [];
    } catch {
      parsedTags = [];
    }

    let finalStatus = "DRAFT";
    let publishDate = null;
    let finalScheduledDate = null;

    if (status === "published") {
      finalStatus = "PUBLISHED";
      publishDate = new Date();
    }

    if (status === "scheduled") {
      finalStatus = "SCHEDULED";

      if (!scheduledPublishDate) {
        return res.status(400).json({
          success: false,
          message: "Scheduled publish date required",
        });
      }

      finalScheduledDate = new Date(scheduledPublishDate);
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
        status: finalStatus,
        featured: featured === "true" || featured === true,
        publishDate,
        scheduledPublishDate: finalScheduledDate,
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
    const articles = await prisma.article.findMany({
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
    const article = await prisma.article.findUnique({
      where: {
        id: Number(req.params.id),
      },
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

/* ================= PREVIEW ARTICLE ================= */
const getPreviewArticle = async (req, res) => {
  try {
    const article = await prisma.article.findFirst({
      where: {
        id: Number(req.params.id),
        status: "SCHEDULED",
      },
      include: {
        category: true,
        author: true,
      },
    });

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Scheduled article not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: article,
    });
  } catch (error) {
    console.error("PREVIEW ARTICLE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET SCHEDULED ARTICLES ================= */
const getScheduledArticles = async (req, res) => {
  try {
    const articles = await prisma.article.findMany({
      where: {
        status: "SCHEDULED",
      },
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
    console.error("GET SCHEDULED ARTICLES ERROR:", error);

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
    const data = { ...req.body };

    if (req.file) {
      data.featuredImage = `/uploads/articles/${req.file.filename}`;
    }

    if (data.tags) {
      try {
        data.tags = JSON.parse(data.tags);
      } catch {
        data.tags = [];
      }
    }

    if (data.categoryId) {
      data.categoryId = Number(data.categoryId);
    }

    if (data.authorId) {
      data.authorId = Number(data.authorId);
    }

    if (data.status === "published") {
      data.status = "PUBLISHED";
      data.publishDate = new Date();
      data.scheduledPublishDate = null;
    }

    if (data.status === "scheduled") {
      data.status = "SCHEDULED";
      data.publishDate = null;

      if (data.scheduledPublishDate) {
        data.scheduledPublishDate = new Date(
          data.scheduledPublishDate
        );
      }
    }

    if (data.status === "draft") {
      data.status = "DRAFT";
      data.publishDate = null;
      data.scheduledPublishDate = null;
    }

    const article = await prisma.article.update({
      where: { id },
      data,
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
    await prisma.article.delete({
      where: {
        id: Number(req.params.id),
      },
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

/* ================= PUBLISH NOW ================= */
const publishArticleNow = async (req, res) => {
  try {
    const article = await prisma.article.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        status: "PUBLISHED",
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

/* ================= ARCHIVE ARTICLE ================= */
const archiveArticle = async (req, res) => {
  try {
    const article = await prisma.article.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        status: "ARCHIVED",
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
  getPreviewArticle,
  updateArticle,
  deleteArticle,
  getScheduledArticles,
  publishArticleNow,
  archiveArticle,
};