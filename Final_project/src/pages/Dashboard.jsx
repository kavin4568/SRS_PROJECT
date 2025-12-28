import AttendanceDashboard from "../components/AttendanceDashboard";
import CheckInOutCard from "../components/CheckInOutCard";
import ShiftDetails from "../components/ShiftDetails";
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="container">
      <div className="ui-bg">
        <div className="page-title">
          <div>
            <div className="title">Dashboard</div>
            <div className="title-highlight" />
          </div>

          <Link to="/employees" className="add-employee-top">
            + Add Employee
          </Link>
        </div>

        <div className="center-block">
          <div className="top-row">
            <AttendanceDashboard />
            <CheckInOutCard />
          </div>

          <div style={{ marginTop: 18 }}>
            <ShiftDetails />
          </div>
        </div>
      </div>
    </div>
  );
}
