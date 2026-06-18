const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    summary: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "General",
    },

    source: {
      type: String,
      default: "Visionary Leaders",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "News",
  newsSchema
);