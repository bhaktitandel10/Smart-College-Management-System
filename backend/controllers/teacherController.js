const User = require("../models/User");
const bcrypt = require("bcryptjs");

// 1. Add Teacher (अब सीधे User मॉडल में सेव होगा)
exports.addTeacher = async (req, res) => {
  try {
    const { name, email, subject, password = "teacher123" } = req.body;

    // चेक करें कि क्या ईमेल पहले से मौजूद है
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // नया Teacher बनाना (role: "teacher" के साथ)
    const newTeacher = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "teacher",
      subject // आपने जो User model में नया field जोड़ा है
    });

    res.status(201).json({
      message: "Teacher added successfully!",
      teacher: newTeacher
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. Get All Teachers (सिर्फ उन्हें लाओ जिनका रोल 'teacher' है)
exports.getTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: "teacher" }).select("-password");
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Delete Teacher
exports.deleteTeacher = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher account deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
