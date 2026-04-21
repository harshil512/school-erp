import React, { useEffect, useState } from "react";
import API from "../../services/api";
import MainLayout from "../../layouts/MainLayout";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    await API.post("/students", { name, class: studentClass });
    fetchStudents();
  };

  return (
    <MainLayout>
      <h2>Students</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Class" onChange={(e) => setStudentClass(e.target.value)} />
      <button onClick={addStudent}>Add</button>

      <hr />

      {students.map((s) => (
        <div key={s.id}>
          {s.name} - {s.class}
        </div>
      ))}
    </MainLayout>
  );
}

export default Students;