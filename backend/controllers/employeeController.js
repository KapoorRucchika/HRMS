const Employee = require("../models/Employee");

exports.create = async (req, res) => {
  try {

    const { email } = req.body;

    /* ✅ PRECHECK EMAIL */
    const emailExists = await Employee.findOne({ email });

    if (emailExists) {
      return res.status(400).json({
        field: "email",
        message: "Email already exists"
      });
    }

    const emp = await Employee.create(req.body);

    res.status(201).json(emp);

  } catch (e) {

    if (e.code === 11000) {
      const field = Object.keys(e.keyPattern)[0];

      return res.status(400).json({
        field,
        message: `${field} already exists`
      });
    }

    if (e.errors) {
      const firstError = Object.values(e.errors)[0];

      return res.status(400).json({
        field: firstError.path,
        message: firstError.message
      });
    }

    res.status(400).json({
      message: "Invalid employee data"
    });
  }
};


exports.list = async (req, res) => {
  const data = await Employee.find().sort({ createdAt: -1 });
  res.json(data);
};


const Attendance = require("../models/Attendance");

exports.remove = async (req, res) => {
  try {
    // find employee first
    const emp = await Employee.findById(req.params.id);

    if (!emp) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    // delete attendance records
    await Attendance.deleteMany({
      employeeId: emp.employeeId
    });

    // delete employee
    await Employee.findByIdAndDelete(req.params.id);

    res.json({
      message: "Employee and attendance records deleted"
    });

  } catch (e) {
    res.status(500).json({
      message: "Delete failed"
    });
  }
};


