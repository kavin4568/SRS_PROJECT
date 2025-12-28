import React, { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

const AttendanceHistory = () => {
  const { state } = useContext(AttendanceContext);

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Name</th>
          <th>Role</th>
          <th>Check In</th>
          <th>Check Out</th>
          <th>Hours</th>
          <th>Overtime</th>
        </tr>
      </thead>
      <tbody>
        {state.records.map((r) => (
          <tr key={r.id}>
            <td>{r.date}</td>
            <td>{r.name}</td>
            <td>{r.role}</td>
            <td>{r.checkIn}</td>
            <td>{r.checkOut || "-"}</td>
            <td>{r.hours}</td>
            <td>{r.overtime}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AttendanceHistory;
