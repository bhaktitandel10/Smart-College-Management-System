import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h3>{role?.toUpperCase()} PANEL</h3>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;