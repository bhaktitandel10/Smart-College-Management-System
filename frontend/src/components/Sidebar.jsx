import { useNavigate } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="logo">CMS</h2>

      <div className="menu">
        <p onClick={() => navigate("/dashboard")}>Dashboard</p>

        {/* ADMIN */}
        {user?.role === "admin" && (
          <>
            <p onClick={() => navigate("/students")}>Students</p>
            <p onClick={() => navigate("/teachers")}>Teachers</p>
            <p onClick={() => navigate("/subjects")}>Subjects</p>
            <p onClick={() => navigate("/attendance")}>Attendance</p>
          </>
        )}

        {/* TEACHER */}
        {user?.role === "teacher" && (
          <>
          
            <p onClick={() => navigate("/subjects")}>Subjects</p>
            <p onClick={() => navigate("/attendance")}>Attendance</p>
            <p>Marks</p>
          </>
        )}

        {/* STUDENT */}
        {user?.role === "student" && (
          <>
            <p>My Subjects</p>
            <p>My Attendance</p>
            <p>My Marks</p>
          </>
        )}
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;