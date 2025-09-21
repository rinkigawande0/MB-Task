import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import TaskCard from "../components/TaskCard";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchTasks = useCallback(async () => {
    try {
      const { data } = await API.get(`/tasks?page=${page}&limit=5`);
      setTasks(data.task || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.log("Error fetching tasks", err);
    }
  }, [page]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    }
  };

  // Categorize tasks by priority
  const highPriorityTasks = tasks.filter(t => t.priority === "high");
  const mediumPriorityTasks = tasks.filter(t => t.priority === "medium");
  const lowPriorityTasks = tasks.filter(t => t.priority === "low");

  // Internal CSS
  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    gap: "20px"
  };

  const columnStyle = {
    flex: 1,
    padding: "15px",
    borderRadius: "10px",
    minHeight: "450px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9"
  };

  const headerStyle = (color) => ({
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#fff",
    padding: "8px",
    borderRadius: "5px",
    backgroundColor: color
  });

  const addButtonStyle = {
    display: "inline-block",
    marginBottom: "15px",
    padding: "8px 15px",
    borderRadius: "5px",
    backgroundColor: "#1976d2",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
  };

  const paginationStyle = {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px"
  };

  const pageButtonStyle = {
    padding: "6px 12px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#1976d2",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  };

  const pageButtonDisabled = {
    ...pageButtonStyle,
    backgroundColor: "#90caf9",
    cursor: "not-allowed"
  };

  return (
    <div style={{ padding: "25px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "15px" }}>📝 My Tasks Dashboard</h2>
      <Link to="/tasks/new" style={addButtonStyle}>
        ➕ Add New Task
      </Link>

      <div style={containerStyle}>
        <div style={columnStyle}>
          <div style={headerStyle("#f44336")}>High Priority</div>
          {highPriorityTasks.length > 0
            ? highPriorityTasks.map(task => (
                <TaskCard key={task._id} task={task} onDelete={handleDelete} />
              ))
            : <p style={{ textAlign: "center" }}>No high priority tasks</p>}
        </div>

        <div style={columnStyle}>
          <div style={headerStyle("#ff9800")}>Medium Priority</div>
          {mediumPriorityTasks.length > 0
            ? mediumPriorityTasks.map(task => (
                <TaskCard key={task._id} task={task} onDelete={handleDelete} />
              ))
            : <p style={{ textAlign: "center" }}>No medium priority tasks</p>}
        </div>

        <div style={columnStyle}>
          <div style={headerStyle("#4caf50")}>Low Priority</div>
          {lowPriorityTasks.length > 0
            ? lowPriorityTasks.map(task => (
                <TaskCard key={task._id} task={task} onDelete={handleDelete} />
              ))
            : <p style={{ textAlign: "center" }}>No low priority tasks</p>}
        </div>
      </div>

      {/* Pagination */}
      <div style={paginationStyle}>
        <button
          style={page === 1 ? pageButtonDisabled : pageButtonStyle}
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ⬅ Prev
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          style={page === totalPages ? pageButtonDisabled : pageButtonStyle}
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}
