const prisma = require("../config/prisma");

const createMagazine = async (req, res) => {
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

  let coverImage = "";
  let pdfUrl = "";

  if (req.files?.coverImage?.length) {
    coverImage = `/uploads/covers/${req.files.coverImage[0].filename}`;
  }

  if (req.files?.pdf?.length) {
    pdfUrl = `/uploads/magazines/${req.files.pdf[0].filename}`;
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
    finalScheduledDate = new Date(scheduledPublishDate);
  }

  const magazine = await prisma.magazine.create({
    data: {
      title,
      slug,
      edition,
      description,
      categoryId: Number(categoryId),
      featured: featured === "true",
      status: finalStatus,
      publishDate,
      scheduledPublishDate: finalScheduledDate,
      coverImage,
      pdfUrl,
    },
  });

  res.json({ success: true, data: magazine });
};

const getMagazines = async (req, res) => {
  const magazines = await prisma.magazine.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.json({ success: true, data: magazines });
};

const getMagazineById = async (req, res) => {
  const magazine = await prisma.magazine.findUnique({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true, data: magazine });
};

const getPreviewMagazine = async (req, res) => {
  const magazine = await prisma.magazine.findFirst({
    where: {
      id: Number(req.params.id),
      status: "SCHEDULED",
    },
  });

  res.json({ success: true, data: magazine });
};

const getScheduledMagazines = async (req, res) => {
  const magazines = await prisma.magazine.findMany({
    where: { status: "SCHEDULED" },
  });

  res.json({ success: true, data: magazines });
};

const updateMagazine = async (req, res) => {
  const data = { ...req.body };

  if (req.files?.coverImage?.length) {
    data.coverImage = `/uploads/covers/${req.files.coverImage[0].filename}`;
  }

  if (req.files?.pdf?.length) {
    data.pdfUrl = `/uploads/magazines/${req.files.pdf[0].filename}`;
  }

  const magazine = await prisma.magazine.update({
    where: { id: Number(req.params.id) },
    data,
  });

  res.json({ success: true, data: magazine });
};

const deleteMagazine = async (req, res) => {
  await prisma.magazine.delete({
    where: { id: Number(req.params.id) },
  });

  res.json({ success: true });
};

module.exports = {
  createMagazine,
  getMagazines,
  getMagazineById,
  getPreviewMagazine,
  getScheduledMagazines,
  updateMagazine,
  deleteMagazine,
};