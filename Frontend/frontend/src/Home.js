// src/pages/HomePage.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.container}>

      {/* Home Content */}
      <div style={styles.content}>
        <h1>Welcome to Task Manager</h1>
        <p style={styles.description}>
          Manage your tasks efficiently! <br />
          Create tasks, set priorities, mark as complete, and stay organized.
        </p>

        {!user && (
          <div style={styles.buttons}>
            <Link to="/login" style={styles.button}>Login</Link>
            <Link to="/register" style={styles.button}>Register</Link>
          </div>
        )}

        {user && (
          <button 
            onClick={() => navigate("/tasks")} 
            style={styles.buttonPrimary}
          >
            Go to My Tasks
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#282c34",
    color: "white",
    padding: "10px 20px",
  },
  logo: {
    margin: 0,
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    marginLeft: "15px",
    fontWeight: "bold",
  },
  navButton: {
    backgroundColor: "#61dafb",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    marginRight: "10px",
    cursor: "pointer",
  },
  content: {
    textAlign: "center",
    marginTop: "50px",
  },
  description: {
    fontSize: "18px",
    margin: "20px 0",
    lineHeight: "1.5",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  button: {
    backgroundColor: "#61dafb",
    color: "#000",
    padding: "10px 20px",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "bold",
  },
  buttonPrimary: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "10px 25px",
    borderRadius: "5px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
