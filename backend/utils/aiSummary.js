const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateSummary(content) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const result = await model.generateContent(
      `Summarize this content in short bullet points:\n\n${content}`
    );

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Utility Error:", error);

    // fallback summary if API fails
    const words = content.split(" ").slice(0, 60).join(" ");
    return words + "...";
  }
}

module.exports = { generateSummary };