import React, { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContextStore";
import AdminAttendancePanel from "../components/AdminAttendancePanel";

const Admin = () => {
  const { state } = useContext(AttendanceContext);

  // Admin login removed — admin statistics are publicly accessible in this app

  return (
    <div className="container">
      <div className="ui-bg">
        <div className="page-title">
          <div>
            <div className="title">Admin Dashboard</div>
            <div className="small">Attendance statistics overview</div>
          </div>
        </div>

        {/* STATS BOXES */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <h3>Total Employees</h3>
            <p>{state.employees.length}</p>
          </div>

          <div className="admin-stat-card">
            <h3>Today's Check-ins</h3>
            <p>{state.records.length}</p>
          </div>

          <div className="admin-stat-card">
            <h3>Total Attendance Records</h3>
            <p>{state.history.length}</p>
          </div>
        </div>

        {/* EXISTING ADMIN PANEL */}
        <AdminAttendancePanel />
      </div>
    </div>
  );
};

export default Admin;
