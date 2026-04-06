import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/student.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // fetch
  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:1001/api/students", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // submit (ADMIN ONLY)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (user.role !== "admin") {
      return toast.error("Only admin allowed");
    }

    setLoading(true);

    try {
      if (editId) {
        await axios.put(
          `http://localhost:1001/api/students/${editId}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.info("Student updated");
        setEditId(null);
      } else {
        await axios.post(
          "http://localhost:1001/api/students",
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Student added");
      }

      setForm({ name: "", email: "", course: "" });
      fetchStudents();
    } catch (err) {
      toast.error("Error occurred");
    }

    setLoading(false);
  };

  // delete (ADMIN ONLY)
  const handleDelete = async (id) => {
    if (user.role !== "admin") {
      return toast.error("Only admin allowed");
    }

    const confirm = window.confirm("Are you sure?");
    if (!confirm) return;

    await axios.delete(`http://localhost:1001/api/students/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    toast.error("Student deleted");
    fetchStudents();
  };

  // filter
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="students-container">
      <h2>Student Management</h2>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM (ADMIN ONLY) */}
      {user.role === "admin" && (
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
            placeholder="Course"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          />

          <button disabled={loading}>
            {loading ? "Processing..." : editId ? "Update" : "Add"}
          </button>
        </form>
      )}

      {/* TABLE */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            {user.role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>

              {user.role === "admin" && (
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => {
                      setForm({
                        name: s.name,
                        email: s.email,
                        course: s.course
                      });
                      setEditId(s._id);
                    }}
                  >
                    Edit
                  </button>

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

export default Students;