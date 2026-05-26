const express = require("express");
const multer = require("multer");
const XLSX = require("xlsx");

const User = require("../models/User");
const Document = require("../models/Document");

const sendEmail = require("../utils/sendEmail");
const emailTemplate = require("../utils/emailTemplate");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

/* ================= ADD USER ================= */
router.post("/add-user", async (req, res) => {
  try {
    const exists = await User.findOne({ regNo: req.body.regNo });

    if (exists) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }

    await User.create({
      ...req.body,
      role: "user"
    });

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

router.post("/upload-users", upload.single("file"), async (req, res) => {
  try {
    console.log("Excel upload API hit");

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    /* ================= READ EXCEL ================= */
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    let added = 0;
    let skipped = 0;

    /* ================= INSERT USERS ================= */
    for (let row of data) {

      const existing = await User.findOne({ regNo: row.regNo });

      if (existing) {
        skipped++;
        continue;
      }

      await User.create({
        regNo: row.regNo,
        name: row.name,
        department: row.department,
        dob: row.dob,
        mobile: row.mobile,
        email: row.email,
        batch: row.batch,
        shift: row.shift,
        role: "user"
      });

      added++;
    }

    res.json({
      success: true,
      message: `Users Added: ${added}, Skipped: ${skipped}`
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Excel processing failed" });
  }
});
/* ================= VIEW USERS ================= */

router.get("/users", async (req, res) => {
  try {

    const search = req.query.search || "";

    const users = await User.find({
      role: "user",
      $or: [
        { regNo: { $regex: search, $options: "i" } },
        { name: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } }
      ]
    });

    res.json(users);

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

/* ================= UPDATE USER ================= */

router.put("/user/:id", async (req, res) => {
  try {

    await User.findByIdAndUpdate(req.params.id, req.body);

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

/* ================= DELETE USER ================= */

router.delete("/user/:id", async (req, res) => {
  try {

    await User.findByIdAndDelete(req.params.id);

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

/* ===================================================== */
/* 🔥 MANUAL REVIEW DOCUMENT APIs */
/* ===================================================== */

/* 📄 GET MANUAL REVIEW DOCUMENTS */

router.get("/manual-review", async (req, res) => {
  try {

    const docs = await Document.find({
      aiStatus: "MANUAL",
      adminStatus: "Pending"
    });

    res.json(docs);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch documents" });
  }
});

/* ===================================================== */
/* ✅ APPROVE / ❌ REJECT DOCUMENT */
/* ===================================================== */

router.put("/manual-review/:id", async (req, res) => {

  try {

    const { status, remark } = req.body;

    const doc = await Document.findById(req.params.id);

    if (!doc) {
      return res.status(404).json({ success: false });
    }

    doc.adminStatus = status;
    doc.adminRemark = remark;

    await doc.save();

    /* 🔹 Send Email Notification */

    const user = await User.findOne({ regNo: doc.regNo });

    if (user && user.email) {

      const html = emailTemplate({
        name: user.name,
        regNo: user.regNo,
        category: doc.category,
        status,
        remark
      });

      await sendEmail(
        user.email,
        "Document Verification Status Update",
        html
      );
    }

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

/* ===================================================== */
/* 📊 DASHBOARD ANALYTICS */
/* ===================================================== */

router.get("/dashboard-stats", async (req, res) => {
  try {

    /* Total Users */
    const totalUsers = await User.countDocuments({ role: "user" });

    /* Total Documents */
    const totalDocs = await Document.countDocuments();

    /* Manual Review Pending */
    const manualPending = await Document.countDocuments({
      aiStatus: "MANUAL",
      adminStatus: "Pending"
    });

    /* REAL vs FAKE Count */
    const realDocs = await Document.countDocuments({
      aiStatus: "REAL"
    });

    const fakeDocs = await Document.countDocuments({
      aiStatus: "FAKE"
    });

    /* Daily Upload Count */
    const dailyUploads = await Document.aggregate([
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$uploadDate"
            }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalUsers,
      totalDocs,
      manualPending,
      realDocs,
      fakeDocs,
      dailyUploads
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});
module.exports = router;