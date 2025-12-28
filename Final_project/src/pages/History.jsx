import React from "react";
import AttendanceHistory from "../components/AttendanceHistory";

const History = () => {
  return (
    <div className="container">
      <div className="ui-bg">
        <div className="page-title">
          <div>
            <div className="title">History</div>
            <div className="small">Attendance records</div>
            <div className="title-highlight" />
          </div>
        </div>

        <div className="card">
          <AttendanceHistory />
        </div>
      </div>
    </div>
  );
};

export default History;
