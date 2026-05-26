const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const Document = require("../models/Document");

const router = express.Router();

/* ================= FILE STORAGE ================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ================= UPLOAD DOCUMENT ================= */

router.post("/upload", upload.single("file"), async (req, res) => {
  try {

    const { category, regNo } = req.body;   // ⭐ get regNo

    let status = "MANUAL";

    /* ================= AI VERIFICATION ================= */

    if (category !== "undertaking") {

      const form = new FormData();
      form.append("file", fs.createReadStream(req.file.path));

      const aiResponse = await axios.post(
        "http://localhost:5000/api/documents/upload",
        form,
        {
          headers: form.getHeaders()
        }
      );

      status = aiResponse.data.result;
    }

    /* ================= SAVE TO DATABASE ================= */

    const doc = await Document.create({

      regNo: regNo,   // ⭐ store regNo

      category: category,

      filePath: req.file.path.replace(/\\/g, "/"), // ⭐ fix Windows path

      aiStatus: status,

      adminStatus: "Pending",

      uploadDate: new Date()
    });

    res.json({
      success: true,
      status: status,
      documentId: doc._id
    });

  } catch (error) {

    console.error("Upload Error:", error);

    res.status(500).json({
      error: "Upload failed"
    });
  }
});

module.exports = router;