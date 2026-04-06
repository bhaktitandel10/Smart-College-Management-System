const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Subject = require("../models/Subject");


exports.getStats = async (req, res) => {
  const students = await Student.countDocuments();
  const teachers = await Teacher.countDocuments();
 const subject = await Subject.countDocuments();

  res.json({ students, teachers,subject });
};