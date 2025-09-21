const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    dueDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["pending", "completed"], // sirf 2 status
      default: "pending",
    },
    priority: {
      type: String,
      enum: ["high", "medium", "low"], // priority management
      default: "low",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // har task ek user se linked hoga
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);