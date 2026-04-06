const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher"// User before Teacher
  }
}, { timestamps: true });

module.exports = mongoose.model("Subject", subjectSchema);