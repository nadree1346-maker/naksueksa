"use client";

import { useRouter } from "next/navigation";
import "./dashboard.css";

export default function DashboardLayout({ children }) {
  const router = useRouter();

  return (
    <>
      {/* SIDEBAR */}
      <section id="sidebar">
        <div className="brand">
          <img src="/naksuksa.png" alt="logo" style={{ width: "70px" }} />
        </div>

        <ul className="side-menu top">
          <li onClick={() => router.push("/dashboard")}>
            <i className="bx bxs-dashboard"></i>
            <span className="text">หน้าแรก</span>
          </li>

          <li onClick={() => router.push("/dashboard/student")}>
            <i className="bx bxs-user"></i>
            <span className="text">นักศึกษา</span>
          </li>

          <li onClick={() => router.push("/dashboard/course")}>
            <i className="bx bxs-book"></i>
            <span className="text">หลักสูตร</span>
          </li>

          <li onClick={() => router.push("/dashboard/subject")}>
            <i className="bx bxs-notepad"></i>
            <span className="text">รายวิชา</span>
          </li>

          <li onClick={() => router.push("/dashboard/grade")}>
            <i className="bx bxs-bar-chart-alt-2"></i>
            <span className="text">เกรด</span>
          </li>
        </ul>

        <ul className="side-menu">
          <li>
            <i className="bx bxs-cog"></i>
            <span className="text">Settings</span>
          </li>

          <li onClick={() => router.push("/login")}>
            <i className="bx bxs-log-out-circle"></i>
            <span className="text">Logout</span>
          </li>
        </ul>
      </section>

      {/* CONTENT */}
      <section id="content">
        <nav>
          <i className="bx bx-menu"></i>

          <form>
            <div className="form-input">
              <input type="search" placeholder="Search..." />
              <button type="submit" className="search-btn">
                <i className="bx bx-search"></i>
              </button>
            </div>
          </form>

          <a href="#" className="notification">
            <i className="bx bxs-bell"></i>
            <span className="num">3</span>
          </a>

          <a href="#" className="profile">
            <img src="/pf.png" alt="proflie" style={{ width: "50px", height: "50px"}} />
          </a>
        </nav>

        {/* 🔥 ตรงนี้สำคัญ */}
        <main>{children}</main>
      </section>
    </>
  );
}