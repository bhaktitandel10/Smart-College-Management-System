const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true
//   },
//   email: {
//     type: String,
//     required: true,
//     // unique: true
//   },
//   password: {
//     type: String,
//     required: true
//   },
//   role: {
//     type: String,
//     enum: ["admin", "teacher", "student"],
//     default: "student"
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("User", userSchema);

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ["admin", "teacher", "student"], 
    default: "student" 
  },
  // सिर्फ टीचर्स के लिए
  subject: { type: String }, 
  // सिर्फ स्टूडेंट्स के लिए
  grade: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
