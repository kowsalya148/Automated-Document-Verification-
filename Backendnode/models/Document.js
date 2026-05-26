const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({

  regNo: String,

  category: String,

  filePath: String,

  aiStatus: String,

  adminStatus: {
    type: String,
    default: "Pending"
  },

  adminRemark: String,

  uploadDate: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Document", documentSchema);