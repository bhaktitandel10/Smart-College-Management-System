// const Student = require("../models/Student");

// //  Add
// exports.addStudent = async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ message: "Only admin allowed" });
//     }

//     const student = await Student.create({
//       ...req.body,
//       userId: req.user.id   // 👈 FIX
//     });
//     res.json(student);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// //  Get
// exports.getStudents = async (req, res) => {
//   try {
//     let students;

//     if (req.user.role === "admin") {
//       students = await Student.find();
//     } else if (req.user.role === "teacher") {
//       students = await Student.find(); // teacher sab dekh sakta hai
//     } else {
//       students = await Student.find({ userId: req.user.id });
//     }

//     res.json(students);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
// // Delete
// exports.deleteStudent = async (req, res) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ message: "Only admin allowed" });
//   }

//   await Student.findByIdAndDelete(req.params.id);
//   res.json({ message: "Deleted" });
// };
// // Update
// exports.updateStudent = async (req, res) => {
//   const updated = await Student.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );

//   res.json(updated);
// }; 
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// 1. Add Student
exports.addStudent = async (req, res) => {
  try {
    const { name, email,course ,grade, password = "student123" } = req.body;

    // चेक करें कि ईमेल पहले से है या नहीं
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // नया Student बनाना (role: "student" के साथ)
    const newStudent = await User.create({
      name,
      email,
      course,
      password: hashedPassword,
      role: "student",
      grade // User model वाला field
    });

    res.status(201).json({
      message: "Student added successfully!",
      student: newStudent
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Get All Students (सिर्फ रोल 'student' वाले)
exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password");
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Delete Student
exports.deleteStudent = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Student removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
