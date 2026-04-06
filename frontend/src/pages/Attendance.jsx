import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/student.css";

function Attendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");

  const token = localStorage.getItem("token");

  // fetch subjects
  const fetchSubjects = async () => {
    const res = await axios.get("http://localhost:1001/api/subjects", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setSubjects(res.data);
  };

  // fetch students
  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:1001/api/students", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const formatted = res.data.map((s) => ({
      studentId: s._id,
      name: s.name,
      status: "present"
    }));

    setStudents(formatted);
  };

  useEffect(() => {
    fetchSubjects();
    fetchStudents();
  }, []);

  // change attendance
  const handleChange = (id, status) => {
    const updated = students.map((s) =>
      s.studentId === id ? { ...s, status } : s
    );
    setStudents(updated);
  };

  // submit
  const handleSubmit = async () => {
    if (!selectedSubject) {
      return alert("Select subject");
    }

    await axios.post(
      "http://localhost:1001/api/attendance",
      {
        subjectId: selectedSubject,
        records: students
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Attendance saved");
  };

  return (
    <div className="students-container">
      <h2>Mark Attendance</h2>

      <select onChange={(e) => setSelectedSubject(e.target.value)}>
        <option value="">Select Subject</option>
        {subjects.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name}
          </option>
        ))}
      </select>

      <table className="student-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.studentId}>
              <td>{s.name}</td>
              <td>
                <select
                  value={s.status}
                  onChange={(e) =>
                    handleChange(s.studentId, e.target.value)
                  }
                >
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleSubmit}>Save Attendance</button>
    </div>
  );
}

export default Attendance;