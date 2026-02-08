const mongoose = require("mongoose");
const validator = require("validator");

const employeeSchema = new mongoose.Schema({
  employeeId: {
  type: String,
  required: [true, "Employee ID is required"],
  unique: true
},

fullName: {
  type: String,
  required: [true, "Full name is required"]
},

email: {
  type: String,
  required: [true, "Email is required"],
  unique: true,
  lowercase: true,
  trim: true,
  match: [/.+\@.+\..+/, "Invalid email format"]
},


department: {
  type: String,
  required: [true, "Department is required"]
}

},{timestamps:true});

module.exports = mongoose.model("Employee", employeeSchema);
