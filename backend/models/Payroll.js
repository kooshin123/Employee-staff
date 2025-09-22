const mongoose = require("mongoose");

const PayrollSchema = new mongoose.Schema({
  employeeId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Employee", 
    required: true 
  },
  name: { type: String, required: true },       // 👈 Employee Name
  position: { type: String, required: true },   // 👈 Employee Position
  basicSalary: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netSalary: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payroll", PayrollSchema);
