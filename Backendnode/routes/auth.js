const express = require("express");
const User = require("../models/User");
const router = express.Router();

/* 🔁 YYYY-MM-DD → DD-MM-YYYY */
function convertToDBFormat(date) {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

/* ================= USER LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // 🔥 convert input date format
    const formattedDOB = convertToDBFormat(password);

    // 🔍 match regNo + dob
    const user = await User.findOne({
      regNo: username,
      dob: formattedDOB
    });

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid credentials"
      });
    }

    res.json({
      success: true,
      role: user.role
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

module.exports = router;
