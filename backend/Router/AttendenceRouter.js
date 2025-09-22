const express = require("express");
const router = express.Router();
const attendanceController = require("../Controller/AttnecdenceController");

// ➕ Create
router.post("/attendance", attendanceController.createAttendance);

// 📖 Get All
router.get("/attendanceRead", attendanceController.getAllAttendance);

// 📖 Get Attendance by EmployeeId
router.get("/attendance/:employeeId", attendanceController.getAttendanceByEmployee);

// ✏️ Update Attendance
router.put("/attendance/:id", attendanceController.updateAttendance);

// ❌ Delete Attendance
router.delete("/attendanceDelte/:id", attendanceController.deleteAttendance);

module.exports = router;
