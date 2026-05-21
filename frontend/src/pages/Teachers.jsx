import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/student.css"; // reuse same css

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
  });

  const token = localStorage.getItem("token");

  const fetchTeachers = async () => {
    const res = await axios.get("http://localhost:1001/api/teachers", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTeachers(res.data);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:1001/api/teachers", form, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setForm({ name: "", email: "", subject: "" });
    fetchTeachers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:1001/api/teachers/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchTeachers();
  };

  return (
    <div className="students-container">
      <h2>Teacher Management</h2>

      <form className="student-form" onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />

        <button>Add Teacher</button>
      </form>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {teachers.map((t) => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.subject}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(t._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Teachers;
