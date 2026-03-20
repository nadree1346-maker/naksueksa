"use client";

import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  return (
    <>
      <div className="head-title">
        <div className="left">
          <h1>หน้าแรก</h1>
        </div>
      </div>

      <ul className="box-info">
        <li onClick={() => router.push("/dashboard/student")}>
          <i className="bx bxs-user"></i>
          <span className="text">
            <h3>Students</h3>
            <p>Manage students</p>
          </span>
        </li>

        <li onClick={() => router.push("/dashboard/course")}>
          <i className="bx bxs-book"></i>
          <span className="text">
            <h3>Courses</h3>
            <p>Manage courses</p>
          </span>
        </li>

        <li onClick={() => router.push("/dashboard/grade")}>
          <i className="bx bxs-bar-chart-alt-2"></i>
          <span className="text">
            <h3>Grades</h3>
            <p>Manage grades</p>
          </span>
        </li>
      </ul>
    </>
  );
}