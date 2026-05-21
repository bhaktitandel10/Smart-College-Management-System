// const Student = require("../models/Student");
// const Teacher = require("../models/Teacher");
// const Subject = require("../models/Subject");


// exports.getStats = async (req, res) => {
//   const students = await Student.countDocuments();
//   const teachers = await Teacher.countDocuments();
//  const subject = await Subject.countDocuments();

//   res.json({ students, teachers,subject });
// };

const User = require("../models/User");
const Subject = require("../models/Subject");

exports.getStats = async (req, res) => {
  try {
    // अब हम User मॉडल में ही role के हिसाब से काउंट करेंगे
    const studentCount = await User.countDocuments({ role: "student" });
    const teacherCount = await User.countDocuments({ role: "teacher" });
    const subjectCount = await Subject.countDocuments();

    res.json({
      students: studentCount,
      teachers: teacherCount,
      subjects: subjectCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
