const prisma = require("../config/prisma");

const createBlog = async (req, res) => {
  const {
    title,
    excerpt,
    content,
    image,
    author,
    category,
    status,
    scheduledPublishDate,
  } = req.body;

  let finalStatus = "DRAFT";
  let publishDate = null;
  let finalScheduledDate = null;

  if (status === "published") {
    finalStatus = "PUBLISHED";
    publishDate = new Date();
  }

  if (status === "scheduled") {
    finalStatus = "SCHEDULED";
    finalScheduledDate = new Date(scheduledPublishDate);
  }

  const blog = await prisma.blog.create({
    data: {
      title,
      excerpt,
      content,
      image,
      author,
      category,
      status: finalStatus,
      publishDate,
      scheduledPublishDate: finalScheduledDate,
    },
  });

  res.json({ success: true, data: blog });
};

const getBlogs = async (req, res) => {
  const blogs = await prisma.blog.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json({ success: true, data: blogs });
};

const getBlogById = async (req, res) => {
  const blog = await prisma.blog.findUnique({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true, data: blog });
};

const getPreviewBlog = async (req, res) => {
  const blog = await prisma.blog.findFirst({
    where: {
      id: Number(req.params.id),
      status: "SCHEDULED",
    },
  });

  res.json({ success: true, data: blog });
};

const getScheduledBlogs = async (req, res) => {
  const blogs = await prisma.blog.findMany({
    where: { status: "SCHEDULED" },
  });

  res.json({ success: true, data: blogs });
};

const updateBlog = async (req, res) => {
  const blog = await prisma.blog.update({
    where: { id: Number(req.params.id) },
    data: req.body,
  });

  res.json({ success: true, data: blog });
};

const deleteBlog = async (req, res) => {
  await prisma.blog.delete({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true });
};

module.exports = {
  createBlog,
  getBlogs,
  getBlogById,
  getPreviewBlog,
  getScheduledBlogs,
  updateBlog,
  deleteBlog,
};