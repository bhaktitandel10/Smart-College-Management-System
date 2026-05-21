const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Points to User model (where role is 'student')
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Points to the teacher who took attendance
    required: true
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true
  },
  status: {
    type: String,
    enum: ["Present", "Absent"],
    default: "Present"
  },
  date: {
    type: String, // Format: YYYY-MM-DD
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
