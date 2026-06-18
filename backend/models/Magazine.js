const mongoose = require("mongoose");

const magazineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    coverImage: {
      type: String,
      default: "",
    },

    pdfUrl: {
      type: String,
      default: "",
    },

    edition: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    publishDate: {
      type: Date,
      default: null,
    },

    scheduledPublishDate: {
      type: Date,
      default: null,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "draft",
        "scheduled",
        "published",
      ],
      default: "draft",
    },

    totalViews: {
      type: Number,
      default: 0,
    },

    seoTitle: {
      type: String,
      default: "",
    },

    seoDescription: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

/*
IMPORTANT:
Use next correctly
*/
magazineSchema.pre(
  "save",
  function (next) {
    if (
      this.status === "scheduled" &&
      !this.scheduledPublishDate
    ) {
      return next(
        new Error(
          "Scheduled magazine must have scheduledPublishDate"
        )
      );
    }

    if (
      this.status === "published" &&
      !this.publishDate
    ) {
      this.publishDate = new Date();
    }

    next();
  }
);

module.exports = mongoose.model(
  "Magazine",
  magazineSchema
);