const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  regNo: { type: String, unique: true },
  name: String,
  department: String,
  dob: String,
  mobile: String,
  email: String,
  batch: String,
  shift: String,
  role: {
    type: String,
    default: "user"
  }
});

module.exports = mongoose.model("User", userSchema);
