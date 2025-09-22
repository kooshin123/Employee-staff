const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  timeIn: { type: String, required: true },
  timeOut: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  task: { type: String, required: true },
  address: { type: String, required: true },
  status: { 
    type: String, 
    enum: ["pending", "in-progress", "completed"], 
    default: "pending" 
  },
}, );

module.exports = mongoose.model("Task", TaskSchema);
