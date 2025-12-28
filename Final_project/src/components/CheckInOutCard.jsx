import React, { useContext, useState, useMemo } from "react";
import { AttendanceContext } from "../context/AttendanceContext";
import { Link } from "react-router-dom";

const CheckInOutCard = () => {
  const { state, dispatch } = useContext(AttendanceContext);
  const [identifier, setIdentifier] = useState("");

  // Find saved employee
  const matched = useMemo(() => {
    if (!identifier) return null;
    return state.employees.find(
      (e) =>
        e.empNo === identifier ||
        e.name?.toLowerCase() === identifier.toLowerCase()
    );
  }, [identifier, state.employees]);

  const name = matched?.name;
  const role = matched?.role;

  // Find today's record for this employee
  const todayRecord = useMemo(() => {
    if (!name) return null;
    return state.records.find(
      (r) =>
        r.name === name &&
        !r.checkOut // active session
    );
  }, [state.records, name]);

  /* ===== ATTENDANCE STATE ===== */
  const canCheckIn = matched && !todayRecord;
  const canCheckOut = matched && todayRecord;
  const isCompleted = matched && !canCheckIn && !canCheckOut;

  return (
    <div className="input-card">
      <div className="card-header">
        <div>
          <div className="card-title">Check In / Check Out</div>
          <div className="card-sub">
            One check-in → one check-out per employee
          </div>
        </div>

        {/* ✅ ADD EMPLOYEE BUTTON (RIGHT CORNER, VISIBLE) */}
        <Link to="/employees" className="add-employee-btn">
          + Add Employee
        </Link>
      </div>

      <div className="input-group">
        <div>
          <label>Employee No / Name</label>
          <input
            placeholder="Enter employee number or name"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
        </div>
      </div>

      <div className="button-row">
        <button
          className="primary"
          disabled={!canCheckIn}
          onClick={() =>
            dispatch({
              type: "CHECK_IN",
              payload: { name, role }
            })
          }
        >
          Check In
        </button>

        <button
          className="secondary"
          disabled={!canCheckOut}
          onClick={() =>
            dispatch({
              type: "CHECK_OUT",
              payload: { name, role }
            })
          }
        >
          Check Out
        </button>
      </div>

      {isCompleted && (
        <div className="status-complete">
          Attendance completed for today ✔
        </div>
      )}
    </div>
  );
};

export default CheckInOutCard;
