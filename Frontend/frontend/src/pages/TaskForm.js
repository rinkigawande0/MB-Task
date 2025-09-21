import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

export default function TaskForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");

  // Fetch task details if editing
  useEffect(() => {
    if (id) {
      API.get(`/tasks/${id}`).then(res => {
        const task = res.data;
        setTitle(task.title);
        setDescription(task.description);
        setDueDate(task.dueDate.slice(0, 10)); // format yyyy-mm-dd
        setPriority(task.priority);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskData = { title, description, dueDate, priority };
    try {
      if (id) {
        await API.put(`/tasks/${id}`, taskData);
      } else {
        await API.post("/tasks", taskData);
      }
      navigate("/tasks");
    } catch (err) {
      console.log(err);
    }
  };

  // Internal CSS styles
  const formContainer = {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold"
  };

  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
  };

  const selectStyle = { ...inputStyle };

  const buttonStyle = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "blue",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px"
  };

  return (
    <div style={formContainer}>
      <h2>{id ? "Edit Task" : "Add New Task"}</h2>
      <form onSubmit={handleSubmit}>
        <label style={labelStyle}>Title</label>
        <input
          type="text"
          style={inputStyle}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label style={labelStyle}>Description</label>
        <textarea
          style={inputStyle}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label style={labelStyle}>Due Date</label>
        <input
          type="date"
          style={inputStyle}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <label style={labelStyle}>Priority</label>
        <select
          style={selectStyle}
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <button type="submit" style={buttonStyle}>
          {id ? "Update Task" : "Create Task"}
        </button>
      </form>
    </div>
  );
}
