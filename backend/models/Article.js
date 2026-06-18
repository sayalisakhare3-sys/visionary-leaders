const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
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
      trim: true,
      lowercase: true,
    },

    summary: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    featuredImage: {
      type: String,
      default: "",
    },

    seoTitle: {
      type: String,
      default: "",
      trim: true,
    },

    seoDescription: {
      type: String,
      default: "",
      trim: true,
    },

    // IMPORTANT FIX 🔥
    // accept mixed input safely (string OR array)
    tags: {
      type: [String],
      default: [],
    },

    publishDate: {
      type: Date,
      default: null,
    },

    scheduledPublishDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["draft", "scheduled", "published", "archived"],
      default: "draft",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    aiSummary: {
      type: String,
      default: "",
    },

    audioUrl: {
      type: String,
      default: "",
    },

    views: {
      type: Number,
      default: 0,
    },

    likes: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

/* ================= PRE-SAVE FIX ================= */
articleSchema.pre("save", function (next) {
  try {
    if (
      this.status === "scheduled" &&
      !this.scheduledPublishDate
    ) {
      return next(
        new Error(
          "Scheduled articles must have scheduledPublishDate"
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
  } catch (err) {
    next(err);
  }
});

/* ================= INDEXES ================= */
articleSchema.index({ status: 1 });
articleSchema.index({ category: 1 });
articleSchema.index({ publishDate: -1 });

module.exports = mongoose.model("Article", articleSchema);