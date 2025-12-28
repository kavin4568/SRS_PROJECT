import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      sessionStorage.setItem("auth", "1");
      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid username or password");
    }
  };

  useEffect(() => {
    // If already authenticated, redirect to dashboard
    if (sessionStorage.getItem("auth") === "1") {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={submit}>
        <h2>System Login</h2>
        <p className="muted">
          Login to access the Office Employee Attendance System
        </p>

        <label>Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <div className="error">{error}</div>}

        <button className="primary">Login</button>
      </form>
    </div>
  );
};

export default Login;