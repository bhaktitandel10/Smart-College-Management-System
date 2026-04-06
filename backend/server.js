const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();


// middleware
app.use(express.json());
app.use(cors());

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/role",require("./routes/roleRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/teachers", require("./routes/teacherRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected #"))
  .catch(err => console.log(err));

  const port=process.env.port||1001
// server start
app.listen(port, () => {
  console.log(`Server running on port ${port} #`);
  
});