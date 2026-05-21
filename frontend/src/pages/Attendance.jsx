// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../styles/student.css";

// function Attendance() {
//   const [subjects, setSubjects] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [selectedSubject, setSelectedSubject] = useState("");

//   const token = localStorage.getItem("token");

//   // fetch subjects
//   const fetchSubjects = async () => {
//     const res = await axios.get("http://localhost:1001/api/subjects", {
//       headers: { Authorization: `Bearer ${token}` }
//     });
//     setSubjects(res.data);
//   };

//   // fetch students
//   const fetchStudents = async () => {
//     const res = await axios.get("http://localhost:1001/api/students", {
//       headers: { Authorization: `Bearer ${token}` }
//     });

//     const formatted = res.data.map((s) => ({
//       studentId: s._id,
//       name: s.name,
//       status: "present"
//     }));

//     setStudents(formatted);
//   };

//   useEffect(() => {
//     fetchSubjects();
//     fetchStudents();
//   }, []);

//   // change attendance
//   const handleChange = (id, status) => {
//     const updated = students.map((s) =>
//       s.studentId === id ? { ...s, status } : s
//     );
//     setStudents(updated);
//   };

//   // submit
//   const handleSubmit = async () => {
//     if (!selectedSubject) {
//       return alert("Select subject");
//     }

//     await axios.post(
//       "http://localhost:1001/api/attendance",
//       {
//         subjectId: selectedSubject,
//         records: students
//       },
//       {
//         headers: { Authorization: `Bearer ${token}` }
//       }
//     );

//     alert("Attendance saved");
//   };

//   return (
//     <div className="students-container">
//       <h2>Mark Attendance</h2>

//       <select onChange={(e) => setSelectedSubject(e.target.value)}>
//         <option value="">Select Subject</option>
//         {subjects.map((s) => (
//           <option key={s._id} value={s._id}>
//             {s.name}
//           </option>
//         ))}
//       </select>

//       <table className="student-table">
//         <thead>
//           <tr>
//             <th>Student</th>
//             <th>Status</th>
//           </tr>
//         </thead>

//         <tbody>
//           {students.map((s) => (
//             <tr key={s.studentId}>
//               <td>{s.name}</td>
//               <td>
//                 <select
//                   value={s.status}
//                   onChange={(e) =>
//                     handleChange(s.studentId, e.target.value)
//                   }
//                 >
//                   <option value="present">Present</option>
//                   <option value="absent">Absent</option>
//                 </select>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <button onClick={handleSubmit}>Save Attendance</button>
//     </div>
//   );
// }

// export default Attendance;

import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/student.css";

function Attendance() {
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [attendanceList, setAttendanceList] = useState({});

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // Fetch Subjects assigned to teacher
      const subRes = await axios.get("http://localhost:1001/api/subjects", config);
      setSubjects(subRes.data);

      // Fetch All Students
      const stuRes = await axios.get("http://localhost:1001/api/students", config);
      setStudents(stuRes.data);

      // Fetch History
      const histRes = await axios.get("http://localhost:1001/api/attendance", config);
      setHistory(histRes.data);

      // Default everyone to Present
      let initial = {};
      stuRes.data.forEach(s => initial[s._id] = "Present");
      setAttendanceList(initial);
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubject) return alert("Select a subject!");

    const attendanceData = students.map(s => ({
      studentId: s._id,
      status: attendanceList[s._id]
    }));

    try {
      await axios.post("http://localhost:1001/api/attendance", 
        { attendanceData, subjectId: selectedSubject, date },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Attendance Saved!");
      fetchData(); // Refresh history
    } catch (err) {
      alert("Error saving attendance");
    }
  };

  return (
    <div className="students-container">
      <h2>Attendance Management</h2>

      {/* FORM SECTION */}
      <form className="student-form" onSubmit={handleSubmit}>
        <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
          <option value="">Select Subject</option>
          {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="add-btn">Save Attendance</button>
      </form>

      {/* MARKING TABLE */}
      <h3>Mark Students</h3>
      <table className="student-table">
        <thead>
          <tr><th>Name</th><th>Status</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>
                <select value={attendanceList[s._id]} onChange={(e) => setAttendanceList({...attendanceList, [s._id]: e.target.value})}>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* HISTORY SECTION */}
      <h3 style={{marginTop: "40px"}}>Attendance Records</h3>
      <table className="student-table">
        <thead>
          <tr><th>Date</th><th>Student</th><th>Subject</th><th>Status</th></tr>
        </thead>
        <tbody>
          {history.map(h => (
            <tr key={h._id}>
              <td>{h.date}</td>
              <td>{h.studentId?.name}</td>
              <td>{h.subjectId?.name}</td>
              <td style={{color: h.status === "Absent" ? "red" : "green"}}>{h.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;

