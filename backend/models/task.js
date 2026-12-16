import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: [
      "housing",
      "cleaning",
      "clothing",
      "cooking",
      "organizing",
      "shopping",
    ],
  },
  estimatedTime: {
    type: Number,
    required: true,
    min: 1,
  },
  status: {
    type: String,
    enum: ["pending", "in-progress", "paused", "completed"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  startedAt: {
    type: Date,
    default: null,
  },
  completedAt: {
    type: Date,
    default: null,
  },
  elapsedTime: {
    type: Number,
    default: 0,
    min: 0,
  },
});

const Task = mongoose.model("task", taskSchema);

export default Task;
