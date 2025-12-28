import React, { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

const AdminAttendancePanel = () => {
  const { state } = useContext(AttendanceContext);

  return (
    <div className="card">
      <h3>Admin Panel</h3>
      <p>Total Records: {state.records.length}</p>
      <button>Export Report</button>
    </div>
  );
};

export default AdminAttendancePanel;
