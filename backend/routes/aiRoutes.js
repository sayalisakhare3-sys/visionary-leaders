const express = require("express");
const router = express.Router();

const { generateSummary } = require("../utils/aiSummary");
const { extractPdfText } = require("../utils/pdfExtractor");

router.post("/summarize", async (req, res) => {
  try {
    const { content, pdfUrl } = req.body;

    let textToSummarize = "";

    // If PDF exists → extract PDF text
    if (pdfUrl) {
      textToSummarize = await extractPdfText(pdfUrl);
    }

    // Otherwise use normal content
    else if (content) {
      textToSummarize = content;
    }

    // Nothing provided
    else {
      return res.status(400).json({
        success: false,
        message: "No content or PDF provided",
      });
    }

    const summary = await generateSummary(textToSummarize);

    res.json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error("AI Summary Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate summary",
    });
  }
});

module.exports = router;