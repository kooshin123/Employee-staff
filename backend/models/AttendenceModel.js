const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },
  name:{
    type:String,required:true
  },

   position:{
    type:String,required:true
  },
  date: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["Present", "Absent", "Late", "Leave"], // ✅ xaalada kala duwan
    required: true,
  },
  checkIn: {
    type: String, // tusaale "09:00 AM"
  },
  checkOut: {
    type: String, // tusaale "05:00 PM"
  },
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
