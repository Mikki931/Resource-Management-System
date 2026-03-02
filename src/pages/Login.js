import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "admin", // default role
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // In a real app you would call the backend here.
    setUser({
      id: form.role === "admin" ? 1 : 2,
      email: form.email,
      role: form.role,
      name: form.role === "admin" ? "Admin" : "User",
    });
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="brand">ResourceHub</h1>
        <p className="subtitle">Sign in to manage and book resources</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="role">Login as</label>
            <select
              id="role"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          <button type="submit" className="login-btn">
            Sign In
          </button>
        </form>

        <p className="footer-text">
          This is a demo login. Connect it to your backend when the API is
          ready.
        </p>
      </div>
    </div>
  );
};

export default Login;
