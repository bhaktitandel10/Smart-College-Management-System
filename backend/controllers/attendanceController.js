// const Attendance = require("../models/Attendance");

// // Mark Attendance
// exports.markAttendance = async (req, res) => {
//   try {
//     const { subjectId, records } = req.body;

//     if (!subjectId || !records) {
//       return res.status(400).json({ message: "Missing data" });
//     }

//     const data = records.map((r) => ({
//       studentId: r.studentId,
//       subjectId,
//       status: r.status
//     }));

//     await Attendance.insertMany(data);

//     res.json({ message: "Attendance saved successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// //  Get Attendance
// exports.getAttendance = async (req, res) => {
//   try {
//     const data = await Attendance.find()
//       .populate("studentId", "name email")
//       .populate("subjectId", "name");

//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
const Attendance = require("../models/Attendance");

// 1. Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { attendanceData, subjectId, date } = req.body;

    const records = attendanceData.map((record) => ({
      studentId: record.studentId,
      subjectId: subjectId,
      status: record.status,
      date: date,
      teacherId: req.user.id // ✅ ये लाइन पक्का जोड़ें
    }));

    await Attendance.insertMany(records);
    res.status(201).json({ message: "Attendance marked!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 2. Get Attendance (यह फंक्शन होना ज़रूरी है, वरना राउटर क्रैश हो जाएगा)
exports.getAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ teacherId: req.user.id })
      .populate("studentId", "name")
      .populate("subjectId", "name")
      .sort({ date: -1 }); // Show latest first
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


