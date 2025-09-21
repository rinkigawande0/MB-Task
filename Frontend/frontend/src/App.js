import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import TaskList from "./pages/TaskList";
import TaskForm from "./pages/TaskForm";
import Home from "./Home";
import TaskDetails from "./pages/TaskDetails";
import Navbar from "./components/Navbar";
import "./App.css"
import React from "react";

const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/login" />;
};

function App() {

    const currentUser = JSON.parse(localStorage.getItem("user")); // current logged-in user

  return (
    <Router>
      <Navbar currentUser={currentUser} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tasks" element={<PrivateRoute><TaskList /></PrivateRoute>} />

        <Route path="/tasks/new" element={<PrivateRoute><TaskForm/></PrivateRoute>} />
        <Route path="/tasks/edit/:id" element={<PrivateRoute><TaskForm /></PrivateRoute>} />
         <Route path="/tasks/:id" element={<PrivateRoute><TaskDetails /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
