import { Link } from "react-router-dom";
import API from "../api";

export default function TaskCard({ task, onDelete }) {
  const getPriorityColor = (priority) => {
    if (priority === "high") return "#f44336"; // red
    if (priority === "medium") return "#ff9800"; // orange
    return "#4caf50"; // green
  };

  const toggleStatus = async () => {
    const newStatus = task.status === "pending" ? "completed" : "pending";
    await API.put(`/tasks/${task._id}`, { status: newStatus });
    if (onDelete) onDelete(); // refresh list
  };

  // Internal CSS
  const cardStyle = {
    border: `2px solid ${getPriorityColor(task.priority)}`,
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.2s, box-shadow 0.2s",
    backgroundColor: "#fff",
  };

  const cardHover = {
    transform: "translateY(-5px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  };

  const buttonStyle = {
    padding: "6px 12px",
    marginRight: "10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold"
  };

  const toggleButtonStyle = {
    ...buttonStyle,
    backgroundColor: task.status === "pending" ? "#1976d2" : "#4caf50",
    color: "#fff",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#f44336",
    color: "#fff",
  };

  const linkStyle = {
    textDecoration: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    backgroundColor: "#ff9800",
    color: "#fff",
    fontWeight: "bold",
    marginRight: "5px",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={e => Object.assign(e.currentTarget.style, cardHover)}
      onMouseLeave={e => Object.assign(e.currentTarget.style, cardStyle)}
    >
      <h3 style={{ marginBottom: "8px" }}>{task.title}</h3>
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Priority:</strong> {task.priority}</p>
      <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>

      <button style={toggleButtonStyle} onClick={toggleStatus}>
        {task.status === "pending" ? "Mark Completed" : "Mark Pending"}
      </button>
      <button style={deleteButtonStyle} onClick={() => onDelete(task._id)}>Delete</button>
      <Link to={`/tasks/edit/${task._id}`} style={linkStyle}>Edit</Link>
      <Link to={`/tasks/${task._id}`} style={linkStyle}>Details</Link>
    </div>
  );
}
