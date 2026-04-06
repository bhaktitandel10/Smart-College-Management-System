const Attendance = require("../models/Attendance");

// ✅ Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { subjectId, records } = req.body;

    if (!subjectId || !records) {
      return res.status(400).json({ message: "Missing data" });
    }

    const data = records.map((r) => ({
      studentId: r.studentId,
      subjectId,
      status: r.status
    }));

    await Attendance.insertMany(data);

    res.json({ message: "Attendance saved successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get Attendance
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.find()
      .populate("studentId", "name email")
      .populate("subjectId", "name");

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};