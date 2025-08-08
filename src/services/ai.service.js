const axios = require("axios");
require("dotenv").config();

const HF_API_KEY = process.env.HF_API_KEY;

async function generateCaption(base64ImageFile) {
  const API_URL = "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base";

  try {
    const response = await axios.post(
      API_URL,
      Buffer.from(base64ImageFile, "base64"), // base64 ko binary me convert karke bhej rahe hain
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/octet-stream",
        },
      }
    );

    return response.data[0]?.generated_text || "No caption generated.";
  } catch (error) {
    console.error("❌ Hugging Face Error:", error.response?.data || error.message);

    if (error.response?.status === 429) {
      return "Rate limit exceeded — try again later.";
    }

    return "Failed to generate caption.";
  }
}

module.exports = generateCaption;
