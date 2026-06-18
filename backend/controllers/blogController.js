const prisma = require("../config/prisma");
/* ================= CREATE BLOG ================= */
const createBlog = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      image,
      author,
      category,
    } = req.body;

    // Validation
    if (!title || !excerpt || !content) {
      return res.status(400).json({
        success: false,
        message:
          "Title, excerpt and content are required",
      });
    }

    const blog = await prisma.blog.create({
      data: {
        title,
        excerpt,
        content,
        image,
        author,
        category,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error) {
    console.error("CREATE BLOG ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL BLOGS ================= */
const getBlogs = async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs,
    });
  } catch (error) {
    console.error("GET BLOGS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET SINGLE BLOG ================= */
const getBlogById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const blog = await prisma.blog.findUnique({
      where: {
        id,
      },
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    console.error("GET BLOG ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE BLOG ================= */
const updateBlog = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingBlog =
      await prisma.blog.findUnique({
        where: {
          id,
        },
      });

    if (!existingBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    const updatedBlog =
      await prisma.blog.update({
        where: {
          id,
        },
        data: req.body,
      });

    return res.status(200).json({
      success: true,
      message:
        "Blog updated successfully",
      data: updatedBlog,
    });
  } catch (error) {
    console.error("UPDATE BLOG ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE BLOG ================= */
const deleteBlog = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingBlog =
      await prisma.blog.findUnique({
        where: {
          id,
        },
      });

    if (!existingBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    await prisma.blog.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message:
        "Blog deleted successfully",
    });
  } catch (error) {
    console.error("DELETE BLOG ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};