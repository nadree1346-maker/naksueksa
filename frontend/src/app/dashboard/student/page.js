"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import "./student.css";

import StudentForm from "../../../components/StudentForm";
import StudentTable from "../../../components/StudentTable";
import StudentChart from "../../../components/StudentChart";
import StudentModal from "../../../components/StudentModal";

export default function Student() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // ✅ แก้ตรงนี้
  const [form, setForm] = useState({
    name: "",
    student_id: "",
    year: "",
    gender: "",
    age: "",
    image: null,
  });

  // โหลดข้อมูล
  const loadStudents = async () => {
    const res = await axios.get("http://localhost:3001/students");
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("student_id", form.student_id);
    formData.append("year", form.year);
    formData.append("gender", form.gender);
    formData.append("age", form.age);
    if (form.image) formData.append("image", form.image);

    if (editingId) {
      await axios.put(
        `http://localhost:3001/students/${editingId}`,
        formData
      );
    } else {
      await axios.post("http://localhost:3001/students", formData);
    }

    // reload + reset
    loadStudents();
    setForm({
      name: "",
      student_id: "",
      year: "",
      gender: "",
      age: "",
      image: null,
    });
    setEditingId(null);
  };

  // delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3001/students/${id}`);
    loadStudents();
  };

  return (
    <main>
      <div className="head-title">
        <h1>นักศึกษาสาขาวิทยาศาสตร์การคำนวณ</h1>
      </div>

      <StudentForm
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
        editingId={editingId}
      />

      <StudentTable
        students={students}
        setSelectedStudent={setSelectedStudent}
        setForm={setForm}
        setEditingId={setEditingId}
        handleDelete={handleDelete}
      />

      <StudentChart students={students} />

      <StudentModal
        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}
      />
    </main>
  );
}