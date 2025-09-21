const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors()); // Frontend backend communication allow krenga
app.use(express.json()); //JSON data ko parse karne k liye
app.use("/api/auth",authRoutes);
app.use("/api/tasks", taskRoutes);

// Simple test route
app.get("/",(req,res)=>{
  res.send("Task Manager Backend is running...");
});
// Example in Node/Express
// app.get("/tasks", authenticateToken, async (req, res) => {
//   const tasks = await tasks.find({ userId: req.user.id }); // only user's tasks
//   res.json(tasks);
// });


// MongoDB connection
mongoose
.connect(process.env.MONGO_URL)
.then(()=>{
  console.log("MongoDB Connected");
  app.listen(5000,()=> console.log("Server running on port 5000"));
})
.catch((err) => console.log(err));