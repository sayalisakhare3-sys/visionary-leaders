const axios = require("axios");
const pdfParse = require("pdf-parse");

const extractPdfText = async (pdfUrl) => {
  try {
    const response = await axios.get(pdfUrl, {
      responseType: "arraybuffer",
    });

    const pdfBuffer = Buffer.from(response.data);

    const data = await pdfParse(pdfBuffer);

    return data.text;
  } catch (error) {
    console.error("PDF Extract Error:", error);
    throw error;
  }
};

module.exports = { extractPdfText };