import React, { useEffect, useState } from "react";
import API from "../../services/api";
import MainLayout from "../../layouts/MainLayout";

function Dashboard() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <MainLayout>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={cardStyle}>Total Students: {students.length}</div>
        <div style={cardStyle}>Active Classes: 5</div>
      </div>
    </MainLayout>
  );
}

const cardStyle = {
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

export default Dashboard;