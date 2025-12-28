import React, { useState, useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

const Employees = () => {
  const { state, dispatch } = useContext(AttendanceContext);
  const [empNo, setEmpNo] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Developer");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const add = () => {
    const trimmedName = name.trim();
    const trimmedEmpNo = empNo.trim();
    const trimmedPhone = phone.trim();

    const newErrors = {};
    if (!trimmedName) newErrors.name = "Name is required";
    if (trimmedEmpNo && state.employees.some((e) => e.empNo === trimmedEmpNo)) newErrors.empNo = "Employee No already exists";
    if (trimmedPhone && !/^\+?\d{7,15}$/.test(trimmedPhone)) newErrors.phone = "Invalid phone number";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const finalEmpNo = trimmedEmpNo || `EMP-${Date.now().toString(36).slice(-6)}`;
    dispatch({ type: "ADD_EMPLOYEE", payload: { empNo: finalEmpNo, name: trimmedName, role, phone: trimmedPhone } });
    setEmpNo(""); setName(""); setPhone(""); setRole("Developer");
    setErrors({});
  };

  return (
    <div className="container">
      <div className="ui-bg">
        <div className="page-title">
          <div>
            <div className="title">Employees</div>
            <div className="small">Manage employee records</div>
            <div className="title-highlight" />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <div className="input-card">
            <div className="card-title">Add Employee</div>
            <div className="input-group">
              <div>
                <label>Employee No</label>
                <input
                  className={errors.empNo ? 'invalid' : ''}
                  value={empNo}
                  onChange={(e) => { setEmpNo(e.target.value); if (errors.empNo) setErrors(prev => ({ ...prev, empNo: undefined })); }}
                />
                {errors.empNo && <div className="field-error">{errors.empNo}</div>}
              </div>
              <div>
                <label>Name</label>
                <input
                  className={errors.name ? 'invalid' : ''}
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: undefined })); }}
                />
                {errors.name && <div className="field-error">{errors.name}</div>}
              </div>
              <div>
                <label>Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option>Developer</option>
                  <option>Tester</option>
                  <option>HR</option>
                  <option>Employee</option>
                </select>
              </div>
              <div>
                <label>Phone</label>
                <input
                  className={errors.phone ? 'invalid' : ''}
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined })); }}
                />
                {errors.phone && <div className="field-error">{errors.phone}</div>}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="primary" onClick={add}>Add</button>
            </div>
          </div>

          <div className="card" style={{ flex: 1 }}>
            <div className="card-title">Existing Employees</div>
            <table className="table">
              <thead>
                <tr><th>Emp No</th><th>Name</th><th>Role</th><th>Phone</th><th></th></tr>
              </thead>
              <tbody>
                {state.employees.map((e) => (
                  <tr key={e.id}>
                    <td>{e.empNo}</td>
                    <td>{e.name}</td>
                    <td>{e.role}</td>
                    <td>{e.phone}</td>
                    <td><button onClick={() => dispatch({ type: 'REMOVE_EMPLOYEE', payload: { id: e.id } })}>Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employees;
