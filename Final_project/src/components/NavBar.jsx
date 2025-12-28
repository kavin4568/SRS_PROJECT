import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    sessionStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <nav>
      <div className="nav-left">Office Attendance</div>
      <div className="nav-right">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/history">History</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/admin">Admin</Link>
        <a onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</a>
      </div>
    </nav>
  );
}
