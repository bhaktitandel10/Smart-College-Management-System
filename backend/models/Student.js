const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String,
  userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
}  // 👈 important (who created it)
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);