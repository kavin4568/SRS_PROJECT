import React, { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

const ShiftDetails = () => {
  const { state } = useContext(AttendanceContext);
  return (
    <div className="shift-box">
      <div className="card-header">
        <div>
          <div className="card-title">Shift Details</div>
          <div className="card-sub">Company fixed timings</div>
        </div>
      </div>
      <p><strong>Company default:</strong> {state.shift.start} — {state.shift.end}</p>
      <div style={{ marginTop: 8 }}>
        <strong>Role-based timings (fixed):</strong>
        <ul>
          {Object.entries(state.shiftByRole).map(([r, t]) => (
            <li key={r}>{r}: {t.start} — {t.end}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ShiftDetails;
