const express = require("express");
const PayRollerController = require("../Controller/payrollController");
const router = express.Router();

// ✅ Create Payroll
router.post("/createPayroll", PayRollerController.createPayroll);

// ✅ Get All Payrolls
router.get("/payrollsRead", PayRollerController.getPayrolls);

// ✅ Get Single Payroll
router.get("/payrollsSingleRead/:id", PayRollerController.getPayrollById);

// ✅ Update Payroll
router.put("/payrollsUpdate/:id", PayRollerController.updatePayroll);

// ✅ Delete Payroll
router.delete("/payrollsdelete/:id", PayRollerController.deletePayroll);

module.exports = router;
