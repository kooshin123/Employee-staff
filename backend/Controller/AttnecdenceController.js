const Attendance = require("../models/AttendenceModel");

// ➕ Create Attendance
const createAttendance = async (req, res) => {
  try {
    const { employeeId, name,position,status, checkIn, checkOut, date } = req.body;

    const attendance = new Attendance({
      employeeId,
      name,
      position,
      status,
      checkIn,
      checkOut,
      date,
    });

    const savedAttendance = await attendance.save();
    res.status(201).json(savedAttendance);
  } catch (err) {
    res.status(400).json({ message: "Error creating attendance", error: err.message });
  }
};

// 📖 Get All Attendance
const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().populate("employeeId", "name position");
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
};

// 📖 Get Single Employee Attendance
const getAttendanceByEmployee = async (req, res) => {
  try {
    const { employeeId } = req.params;
    const records = await Attendance.find({ employeeId }).populate("employeeId", "name position");
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching employee attendance", error: err.message });
  }
};

// ✏️ Update Attendance
const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Attendance.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating attendance", error: err.message });
  }
};

// ❌ Delete Attendance
const deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    await Attendance.findByIdAndDelete(id);
    res.json({ message: "Attendance deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting attendance", error: err.message });
  }
};

module.exports = {
  createAttendance,
  getAllAttendance,
  getAttendanceByEmployee,
  updateAttendance,
  deleteAttendance,
};
