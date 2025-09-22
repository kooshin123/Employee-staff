const Payroll = require("../models/Payroll");

// Create Payroll
const createPayroll = async (req, res) => {
  try {
    const { employeeId, name, position, basicSalary, allowances, deductions } = req.body;

    const netSalary = basicSalary + (allowances || 0) - (deductions || 0);

    const payroll = new Payroll({
      employeeId,
      name,
      position,
      basicSalary,
      allowances,
      deductions,
      netSalary,
    });

    const savedPayroll = await payroll.save();
    res.status(201).json(savedPayroll);
  } catch (err) {
    res.status(400).json({ message: "Error creating payroll", error: err.message });
  }
};

// Read All Payrolls
const getPayrolls = async (req, res) => {
  try {
    const payrolls = await Payroll.find().populate("employeeId", "name email position");
    res.json(payrolls);
  } catch (err) {
    res.status(500).json({ message: "Error fetching payrolls", error: err.message });
  }
};

// Read Single Payroll
const getPayrollById = async (req, res) => {
  try {
    const payroll = await Payroll.findById(req.params.id)
      .populate("employeeId", "name email position");

    if (!payroll) {
      return res.status(404).json({ message: "Payroll not found" });
    }

    res.json(payroll);
  } catch (err) {
    res.status(500).json({ message: "Error fetching payroll", error: err.message });
  }
};

// Update Payroll
const updatePayroll = async (req, res) => {
  try {
    const { name, position, basicSalary, allowances, deductions } = req.body;

    let updateFields = { name, position, basicSalary, allowances, deductions };

    // Recalculate net salary haddii values la bedelo
    if (basicSalary !== undefined || allowances !== undefined || deductions !== undefined) {
      updateFields.netSalary =
        (basicSalary || 0) + (allowances || 0) - (deductions || 0);
    }

    const payroll = await Payroll.findByIdAndUpdate(req.params.id, updateFields, { new: true })
      .populate("employeeId", "name email position");

    if (!payroll) {
      return res.status(404).json({ message: "Payroll not found" });
    }

    res.json(payroll);
  } catch (err) {
    res.status(400).json({ message: "Error updating payroll", error: err.message });
  }
};

// Delete Payroll
const deletePayroll = async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndDelete(req.params.id);

    if (!payroll) {
      return res.status(404).json({ message: "Payroll not found" });
    }

    res.json({ message: "Payroll deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting payroll", error: err.message });
  }
};

module.exports = {
  createPayroll,
  getPayrolls,
  getPayrollById,
  updatePayroll,
  deletePayroll,
};
