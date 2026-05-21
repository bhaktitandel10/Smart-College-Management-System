import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({ students: 0, teachers: 0 , subjects: 0});

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get("http://localhost:1001/api/dashboard");
      setStats(res.data);
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <div className="stats">
            <div className="stat-card">
              <h3>Students</h3>
              <p>{stats.students}</p>
            </div>

            <div className="stat-card">
              <h3>Teachers</h3>
              <p>{stats.teachers}</p>
            </div>
            <div className="stat-card">
              <h3>Subject</h3>
              <p>{stats.subjects || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;