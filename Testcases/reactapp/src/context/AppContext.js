import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [people, setPeople] = useState([]);

  const addPerson = (name) => {
    if (!name.trim()) return;
    setPeople([...people, { name, status: null }]);
  };

  const markAttendance = (index, status) => {
    const updated = [...people];
    updated[index].status = status;
    setPeople(updated);
  };

  const stats = {
    total: people.length,
    present: people.filter(p => p.status === 'Present').length,
    absent: people.filter(p => p.status === 'Absent').length
  };

  return (
    <AppContext.Provider value={{ people, addPerson, markAttendance, stats }}>
      {children}
    </AppContext.Provider>
  );
};
