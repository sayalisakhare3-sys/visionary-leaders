const prisma = require("../config/prisma");

const createNews = async (req, res) => {
  const {
    title,
    content,
    image,
    category,
    author,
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

  const news = await prisma.news.create({
    data: {
      title,
      content,
      image,
      category,
      author,
      status: finalStatus,
      publishDate,
      scheduledPublishDate: finalScheduledDate,
    },
  });

  res.json({ success: true, data: news });
};

const getNews = async (req, res) => {
  const news = await prisma.news.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json({ success: true, data: news });
};

const getNewsById = async (req, res) => {
  const news = await prisma.news.findUnique({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true, data: news });
};

const getPreviewNews = async (req, res) => {
  const news = await prisma.news.findFirst({
    where: {
      id: Number(req.params.id),
      status: "SCHEDULED",
    },
  });

  res.json({ success: true, data: news });
};

const getScheduledNews = async (req, res) => {
  const news = await prisma.news.findMany({
    where: { status: "SCHEDULED" },
  });

  res.json({ success: true, data: news });
};

const updateNews = async (req, res) => {
  const news = await prisma.news.update({
    where: { id: Number(req.params.id) },
    data: req.body,
  });

  res.json({ success: true, data: news });
};

const deleteNews = async (req, res) => {
  await prisma.news.delete({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true });
};

module.exports = {
  createNews,
  getNews,
  getNewsById,
  getPreviewNews,
  getScheduledNews,
  updateNews,
  deleteNews,
};