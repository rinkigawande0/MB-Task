import React from "react";
import { Link, useNavigate } from "react-router-dom";
import HomePage from "../Home";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navStyle = {
    backgroundColor: "#333",
    color: "#fff",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const linkStyle = {
    color: "#fff",
    marginLeft: "15px",
    textDecoration: "none"
  };

  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: "bold", fontSize: "20px" }}>Task Manager</div>
      <div>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/tasks" style={linkStyle}>Tasks</Link>
        <Link to="/tasks/new" style={linkStyle}>AddTask</Link>
        <button onClick={handleLogout} style={{ marginLeft: "15px" }}>Logout</button>
      </div>
    </nav>
  );
}
