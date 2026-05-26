const express = require("express");
const cors = require("cors");
const path = require("path");

/* ================= DATABASE ================= */
require("./config/db");

/* ================= ROUTES ================= */
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/adminRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

/* ================= CORS ================= */
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);

/* ================= MIDDLEWARE ================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ================= STATIC FILES ================= */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ================= API ROUTES ================= */

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

/* 🔹 Document Upload + AI Verification */
app.use("/api/documents", documentRoutes);

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {
  res.send("Node Backend Running Successfully");
});

/* ================= SERVER START ================= */

const PORT = 5001;

app.listen(PORT, () => {
  console.log(`🚀 Node.js Server running on http://localhost:${PORT}`);
});