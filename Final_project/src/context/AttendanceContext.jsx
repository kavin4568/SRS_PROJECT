import React, { useReducer, useEffect } from "react";
import { AttendanceContext } from "./AttendanceContextStore";

const initialState = {
  records: [],
  history: [],
  employees: [],
  shift: { start: "09:00", end: "17:00" },
  shiftByRole: {
    Developer: { start: "09:00", end: "17:00" },
    Tester: { start: "10:00", end: "18:00" },
    HR: { start: "09:30", end: "17:30" }
  },
  // monthly statistics: { 'YYYY-MM': { [name]: { daysPresent: n, totalHours: x, totalOvertime: y } } }
  monthlyStats: {}
};

const reducer = (state, action) => {
  switch (action.type) {
    case "CHECK_IN": {
      const { name, role } = action.payload || {};
      const now = new Date();
      const entry = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2,8),
        name: name || "Unknown",
        role: role || "Employee",
        date: now.toLocaleDateString(),
        dateISO: now.toISOString().split("T")[0],
        checkIn: now.toLocaleTimeString(),
        checkInISO: now.toISOString(),
        checkOut: null,
        checkOutISO: null,
        hours: 0,
        overtime: 0
      };
      const newRecords = [...state.records, entry];
      return {
        ...state,
        records: newRecords,
        history: [...state.history, { id: entry.id, name: entry.name, role: entry.role, date: entry.date, checkIn: entry.checkIn }],
        monthlyStats: computeMonthlyStats(newRecords)
      };
    }

    case "CHECK_OUT": {
      const { name, role } = action.payload || {};
      // find most recent unfinished record for this name+role
      let targetIndex = -1;
      for (let i = state.records.length - 1; i >= 0; i--) {
        const r = state.records[i];
        if (!r.checkOut && r.name === name && r.role === role) {
          targetIndex = i;
          break;
        }
      }
      if (targetIndex === -1) return state; // nothing to check out
      const updated = state.records.map((rec, idx) => {
        if (idx !== targetIndex) return rec;
        const outTime = new Date();
        const inTime = rec.checkInISO ? new Date(rec.checkInISO) : new Date();
        const hoursNum = Number(((outTime - inTime) / 3600000).toFixed(2));
        const overtimeNum = hoursNum > 8 ? Number((hoursNum - 8).toFixed(2)) : 0;
        return {
          ...rec,
          checkOut: outTime.toLocaleTimeString(),
          checkOutISO: outTime.toISOString(),
          hours: hoursNum,
          overtime: overtimeNum
        };
      });
      return { ...state, records: updated, monthlyStats: computeMonthlyStats(updated) };
    }

    case "SET_SHIFT_FOR_ROLE": {
      const { role, start, end } = action.payload || {};
      return {
        ...state,
        shiftByRole: { ...state.shiftByRole, [role]: { start, end } }
      };
    }

    case "REMOVE_RECORD": {
      const { id } = action.payload || {};
      const remaining = state.records.filter((r) => r.id !== id);
      return { ...state, records: remaining, monthlyStats: computeMonthlyStats(remaining) };
    }

    case "ADD_EMPLOYEE": {
      const emp = action.payload;
      if (!emp) return state;
      const id = emp.id || Date.now().toString(36);
      const empNo = emp.empNo || `EMP-${id.slice(-6)}`;
      const newEmp = { id, empNo, name: emp.name, role: emp.role, phone: emp.phone };
      return { ...state, employees: [...state.employees, newEmp] };
    }

    case "REMOVE_EMPLOYEE": {
      const { id } = action.payload || {};
      return { ...state, employees: state.employees.filter((e) => e.id !== id) };
    }

    default:
      return state;
  }
};

export const AttendanceProvider = ({ children }) => {
  const init = () => {
    try {
      const raw = localStorage.getItem("attendance_state");
      if (raw) {
        // migrate: load only employees and shift settings from previous full snapshot
        const parsed = JSON.parse(raw);
        return { ...initialState, employees: parsed.employees || [], shiftByRole: parsed.shiftByRole || initialState.shiftByRole };
      }
      const empRaw = localStorage.getItem("attendance_employees");
      if (empRaw) return { ...initialState, employees: JSON.parse(empRaw) };
    } catch {
      // ignore
    }
    return initialState;
  };

  const [state, dispatch] = useReducer(reducer, initialState, init);

  // Persist only employees (attendance records/history are in-memory only)
  useEffect(() => {
    try {
      localStorage.setItem("attendance_employees", JSON.stringify(state.employees));
      // debug: log when employees are persisted
      console.debug("Persisted employees", state.employees.length);
    } catch (e) {
      console.error("Failed to persist employees", e);
    }
  }, [state.employees]);

  return (
    <AttendanceContext.Provider value={{ state, dispatch }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export { AttendanceContext };

function computeMonthlyStats(records) {
  const stats = {};
  records.forEach((r) => {
    if (!r.checkOutISO) return; // only completed records
    const month = r.checkOutISO.split("-").slice(0, 2).join("-"); // YYYY-MM
    if (!stats[month]) stats[month] = {};
    const name = r.name || "Unknown";
    if (!stats[month][name]) stats[month][name] = { daysPresent: 0, totalHours: 0, totalOvertime: 0 };
    stats[month][name].daysPresent += 1;
    stats[month][name].totalHours += Number(r.hours) || 0;
    stats[month][name].totalOvertime += Number(r.overtime) || 0;
  });
  // round totals to 2 decimals
  Object.values(stats).forEach((byName) => {
    Object.values(byName).forEach((s) => {
      s.totalHours = Number(s.totalHours.toFixed(2));
      s.totalOvertime = Number(s.totalOvertime.toFixed(2));
    });
  });
  return stats;
}
