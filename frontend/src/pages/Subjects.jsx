import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/student.css";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    teacherId: ""
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // fetch teachers (ADMIN ONLY)
  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:1001/api/teachers", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTeachers(res.data);
  };

  // fetch subjects
  const fetchSubjects = async () => {
    const res = await axios.get("http://localhost:1001/api/subjects", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setSubjects(res.data);
  };

  useEffect(() => {
    fetchSubjects();
    if (user.role === "admin") fetchTeachers();
  }, []);

  // submit (ADMIN ONLY)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (user.role !== "admin") return;

    await axios.post("http://localhost:1001/api/subjects", form, {
      headers: { Authorization: `Bearer ${token}` }
    });

    setForm({ name: "", teacherId: "" });
    fetchSubjects();
  };

  // delete (ADMIN ONLY)
  const handleDelete = async (id) => {
    if (user.role !== "admin") return;

    await axios.delete(`http://localhost:1001/api/subjects/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchSubjects();
  };

  return (
    <div className="students-container">
      <h2>Subject Management</h2>

      {/* FORM (ADMIN ONLY) */}
      {user.role === "admin" && (
        <form className="student-form" onSubmit={handleSubmit}>
          <input
            placeholder="Subject Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <select
            value={form.teacherId}
            onChange={(e) =>
              setForm({ ...form, teacherId: e.target.value })
            }
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name}
              </option>
            ))}
          </select>

          <button>Add Subject</button>
        </form>
      )}

      {/* TABLE */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Teacher</th>
            {user.role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {subjects.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.teacherId?.name || "N/A"}</td>

              {user.role === "admin" && (
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(s._id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Subjects;