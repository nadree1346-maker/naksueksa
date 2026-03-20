"use client";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend
);

export default function StudentChart({ students }) {

  // 📊 Year Chart
  const yearCount = {};
  students.forEach(s => {
    yearCount[s.year] = (yearCount[s.year] || 0) + 1;
  });

  const yearData = {
    labels: Object.keys(yearCount),
    datasets: [{
      label: "Students per Year",
      data: Object.values(yearCount),
      backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      borderRadius: 10,
    }]
  };

  // 🧍 Gender Chart
  const genderCount = {};
  students.forEach(s => {
    genderCount[s.gender] = (genderCount[s.gender] || 0) + 1;
  });

  const genderData = {
    labels: Object.keys(genderCount),
    datasets: [{
      data: Object.values(genderCount),
      backgroundColor: ["#60a5fa", "#f472b6"],
    }]
  };

  // 🎂 Age Chart
  const ageCount = {};
  students.forEach(s => {
    ageCount[s.age] = (ageCount[s.age] || 0) + 1;
  });

  const ageData = {
    labels: Object.keys(ageCount),
    datasets: [{
      label: "Age Distribution",
      data: Object.values(ageCount),
      backgroundColor: "#6366f1",
      borderRadius: 8,
    }]
  };

  return (
    <div className="table-data" style={{ display: "grid", gap: "20px" }}>

      <div className="order">
        <h3>Students per Year</h3>
        <div style={{ height: "300px" }}>
          <Bar data={yearData} />
        </div>
      </div>

      <div className="order">
        <h3>Gender Distribution</h3>
        <div style={{ height: "300px" }}>
          <Pie data={genderData} />
        </div>
      </div>

      <div className="order">
        <h3>Age Distribution</h3>
        <div style={{ height: "300px" }}>
          <Bar data={ageData} />
        </div>
      </div>

    </div>
  );
}