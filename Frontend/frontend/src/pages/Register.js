import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/register", form);
      console.log(data);
      
      alert("User registered successfully");
      navigate("/login"); // After registration, redirect to login
    } catch (err) {
      alert(err.response.data.message);
    }
  };

 const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to right, #74ebd5, #acb6e5)",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      backgroundColor: "#fff",
      padding: "50px 40px",
      borderRadius: "20px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
      width: "100%",
      maxWidth: "400px",
      transition: "transform 0.3s",
    },
    cardHover: {
      transform: "scale(1.03)",
    },
    title: { textAlign: "center", marginBottom: "30px", color: "#333", fontSize: "28px" },
    input: {
      width: "100%",
      padding: "14px",
      marginBottom: "20px",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "15px",
      outline: "none",
      transition: "border-color 0.3s",
    },
    button: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#61dafb",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "bold",
      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
      transition: "background-color 0.3s, transform 0.2s",
    },
    linkText: { textAlign: "center", marginTop: "20px", color: "#555", fontSize: "14px", fontStyle: "italic" },
    link: { color: "#007bff", textDecoration: "none", fontWeight: "bold" },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={styles.input}
            onFocus={(e) => (e.target.style.borderColor = "#ff7e5f")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={styles.input}
            onFocus={(e) => (e.target.style.borderColor = "#ff7e5f")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={styles.input}
            onFocus={(e) => (e.target.style.borderColor = "#ff7e5f")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#ff4e2e";
              e.target.style.transform = "scale(1.03)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#ff7e5f";
              e.target.style.transform = "scale(1)";
            }}
          >
            Register
          </button>
        </form>
        <div style={styles.linkText}>
          Already registered?{" "}
          <Link to="/login" style={styles.link}>
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
