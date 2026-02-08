const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);

app.get("/", (req,res)=>res.send("HRMS Lite API Running"));
console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("TEST =", process.env.TEST_VAR);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("Mongo Connected");
  app.listen(5000, ()=> console.log("Server running"));
})
.catch(console.error);
