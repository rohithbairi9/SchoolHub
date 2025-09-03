const express = require("express");
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const Gallery = require("../models/gallery.model");
require("dotenv").config();

const router = express.Router();

// ✅ Cloudinary setup inline
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer (store file in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// 📌 Upload one photo


router.post("/", upload.single("image"), async (req, res) => {
  try {
    console.log("POST /gallery called");

    // Check multer
    if (!req.file) {
      console.error("No file received by multer");
      return res.status(400).json({ error: "No file selected" });
    }

    console.log("File received by multer:", req.file.originalname, req.file.size, "bytes");

    // Upload to Cloudinary
    const stream = cloudinary.uploader.upload_stream(
      { folder: "school_gallery" },
      async (error, result) => {
        console.log("Entered Cloudinary callback");

        if (error) {
          console.error("Cloudinary upload error:", error);
          return res.status(500).json({ error: error.message || error });
        }

        console.log("Cloudinary result:", result);

        try {
          // Save to MongoDB
          const newImage = new Gallery({ url: result.secure_url });
          const savedImage = await newImage.save();
          console.log("Saved to MongoDB:", savedImage);
          res.json(savedImage);
        } catch (mongoErr) {
          console.error("MongoDB save error:", mongoErr);
          res.status(500).json({ error: mongoErr.message || mongoErr });
        }
      }
    );

    // Send the file buffer to Cloudinary
    stream.end(req.file.buffer);
    console.log("File buffer sent to Cloudinary");

  } catch (err) {
    console.error("Route error:", err);
    res.status(500).json({ error: err.message || "Upload failed" });
  }
});


// 📌 Get all photos
router.get("/", async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch images" });
  }
});

module.exports = router;
