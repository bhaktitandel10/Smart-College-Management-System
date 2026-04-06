const Teacher = require("../models/Teacher");
const User = require("../models/User");

// only users with role teacher
exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add Teacher
exports.addTeacher = async (req, res) => {
  try {
    const { name, email, subject } = req.body;

    const teacher = await Teacher.create({
      name,
      email,
      subject,
      userId: req.user.id
    });

    res.status(201).json(teacher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// ✅ only users with role teacher
// exports.getTeachers = async (req, res) => {
//   try {
//     const teachers = await User.find({ role: "teacher" });
//     res.json(teachers);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

//  Delete Teacher
exports.deleteTeacher = async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id) ;
    res.json({ message: "Teacher deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};