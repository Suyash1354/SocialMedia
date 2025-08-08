const generateCaption = require("../services/ai.service");
const uploadFile = require("../services/storage.service");
const postModel = require("../Model/postsModel")
const {v4: uuidv4} = require('uuid')

async function createpostController(req, res) {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    const base64ImageFile = Buffer.from(file.buffer).toString("base64");

    const result = await uploadFile(file.buffer, `${uuidv4()}`)

    const caption = await generateCaption(base64ImageFile);

    res.status(201).json({
      message: "Image uploaded and caption generated.",
      caption: caption,
      result
    });
  } catch (err) {
    console.error("💥 createpostController Error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
}

module.exports = { createpostController };
