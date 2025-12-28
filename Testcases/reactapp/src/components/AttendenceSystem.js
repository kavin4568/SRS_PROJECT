import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';

const AttendanceSystem = () => {
  const { people, addPerson, markAttendance, stats } = useContext(AppContext);
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    if (e) e.preventDefault();   // safe for both submit & keydown
    if (!name.trim()) return;
    addPerson(name);
    setName('');
  };

  return (
    <div>
      <h1>Attendance System</h1>
      <h2>Welcome to Attendance System</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleSubmit(e);   
            }
          }}
        />
        <button type="submit">Add Person</button>
      </form>

      {people.length === 0 && <p>No people added yet</p>}

      <ul>
        {people.map((person, index) => (
          <li key={index}>
            {person.name}
            <button onClick={() => markAttendance(index, 'Present')}>
              Present
            </button>
            <button onClick={() => markAttendance(index, 'Absent')}>
              Absent
            </button>
          </li>
        ))}
      </ul>

      <h3>Statistics</h3>
      <p>Total: {stats.total}</p>
      <p>Present: {stats.present}</p>
      <p>Absent: {stats.absent}</p>
    </div>
  );
};

export default AttendanceSystem;
