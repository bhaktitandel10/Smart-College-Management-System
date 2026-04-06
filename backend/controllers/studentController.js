const Student = require("../models/Student");

// ➕ Add
exports.addStudent = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin allowed" });
    }

    const student = await Student.create({
      ...req.body,
      userId: req.user.id   // 👈 FIX
    });
    res.json(student);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📄 Get
exports.getStudents = async (req, res) => {
  try {
    let students;

    if (req.user.role === "admin") {
      students = await Student.find();
    } else if (req.user.role === "teacher") {
      students = await Student.find(); // teacher sab dekh sakta hai
    } else {
      students = await Student.find({ userId: req.user.id });
    }

    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// ❌ Delete
exports.deleteStudent = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only admin allowed" });
  }

  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
// ✏️ Update
exports.updateStudent = async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};