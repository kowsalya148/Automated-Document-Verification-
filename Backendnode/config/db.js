const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://kowsi:Kowsi2214@cluster0.f0ccqu2.mongodb.net/document_screening")
  .then(() => console.log("MongoDB Connected 😍"))
  .catch(err => console.error(err));
