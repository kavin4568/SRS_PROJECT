import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './styles.css';
import { AttendanceProvider } from "./context/AttendanceContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AttendanceProvider>
      <App />
    </AttendanceProvider>
  </React.StrictMode>
);
