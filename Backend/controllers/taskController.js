const Task = require("../models/Task");

// Create new task
exports.createTask = async (req,res) =>{
  try {
    const { title, description, dueDate, priority } = req.body;

    const task = await Task.create({
      title,
      description,
      dueDate,
      priority,
      user:req.user._id, //logged in user ka task;
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({message: err.message});
  }
};

// Get all tasks (with pagination)
exports.getTasks = async (req,res) =>{
  try {
    const { page=1, limit=5} = req.query;

    const task = await Task.find(
      {
        user:req.user.id
      }
    )
    .limit(limit *1)
    .skip((page -1) * limit)
    .sort({createdAt: -1});

    const total = await Task.countDocuments({user:req.user.id});

    res.json({
      task,
      totalPages: Math.ceil(total/limit),
      currentPage:page,
    });
  } catch (err) {
    res.status(500).json({message:err.message});
  }
};

// Get single task
exports.getTaskById = async(req,res) => {
  try {
    const task = await Task.findById(req.params.id);

    if(!task || task.user.toString() !== req.user.id)
      return res.status(404).json({message:"Task not found"});

    res.json(task);
  } catch (err) {
    res.status(500).json({message:err.message});
  }
};

// Update task

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.user.toString() !== req.user.id)
      return res.status(404).json({ message: "Task not found" });

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task || task.user.toString() !== req.user.id)
      return res.status(404).json({ message: "Task not found" });

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};