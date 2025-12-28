import React, { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

const AttendanceDashboard = () => {
  const { state } = useContext(AttendanceContext);
  const today = state.records[state.records.length - 1];

  return (
    <div className="stat-box">
      <div className="card-header">
        <div>
          <div className="card-title">Today's Summary</div>
          <div className="card-sub">Quick daily overview</div>
        </div>
      </div>
      {today ? (
        <div className="centered-column">
          <div className="stat-value">{today.hours || 0} hrs</div>
          <div className="stat-meta">Overtime: {today.overtime || 0} hrs</div>
        </div>
      ) : (
        <div className="muted">No attendance recorded</div>
      )}
    </div>
  );
};

export default AttendanceDashboard;
