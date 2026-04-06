const Subject = require("../models/Subject");

// ➕ Add Subject (Admin only ideally)
exports.addSubject = async (req, res) => {
  try {
    const { name, teacherId } = req.body;

    const subject = await Subject.create({
      name,
      teacherId
    });

    res.status(201).json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📄 Get Subjects (ROLE BASED 🔥)
exports.getSubjects = async (req, res) => {
  try {
    let subjects;

    if (req.user.role === "admin") {
      subjects = await Subject.find().populate("teacherId", "name");
    }

    else if (req.user.role === "teacher") {
      subjects = await Subject.find({
        teacherId: req.user.id   // ✅ FIX
      }).populate("teacherId", "name");
    }

    else {
      subjects = [];
    }

    res.json(subjects);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ❌ Delete Subject (Admin only ideally)
exports.deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};