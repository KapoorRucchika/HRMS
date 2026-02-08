# HRMS Lite — Full Stack Human Resource Management System

## Project Overview

HRMS Lite is a lightweight full-stack Human Resource Management System built as an internal admin tool to manage employees and track daily attendance.

The application allows an admin to add and manage employee records, mark daily attendance, and view attendance history with filtering and dashboard summaries. It focuses on essential HR operations and demonstrates clean full-stack architecture, RESTful API design, database validation, and a professional UI.

This project was developed as a full-stack coding assignment.

---

## Live Application

Frontend (Netlify):
(https://stellular-mochi-755d5c.netlify.app)

Backend API (Render):
(https://hrms-x9v2.onrender.com)

---

## Features

### Employee Management

* Add employee with:

  * Unique Employee ID
  * Full Name
  * Unique Email (validated)
  * Department
* View employee list in table format
* Delete employee
* Cascade delete: removing an employee also deletes their attendance records
* Field-level validation with inline error messages

---

### Attendance Management

* Mark attendance (Present / Absent)
* Prevent future date attendance
* Prevent duplicate attendance for the same employee on the same date
* One record per employee per day (DB enforced)
* View attendance per employee
* Filter attendance by date
* Loading and empty states handled

---

### Dashboard

* Total employees count
* Present today count
* Absent today count
* Attendance percentage today

---

## Bonus Features Implemented

*  Filter attendance records by date
*  Display total present days per employee
*  Dashboard summary metrics

---

## Tech Stack Used

### Frontend

* React (Vite)
* JavaScript
* Axios
* React Router
* Custom CSS (professional layered white UI)

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Database

* MongoDB Atlas

### Deployment

* Frontend: Netlify
* Backend: Render

---

## Steps to Run the Project Locally

###  Clone Repository
git clone https://github.com/KapoorRucchika/HRMS.git
cd HRMS

### Backend Setup
cd backend
npm install

Create a `.env` file inside the backend folder:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Run backend:

npm run dev

Backend runs at:

http://localhost:5000

### Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173

### Frontend API Configuration

In production, the frontend API base URL is configured to point to the deployed Render backend:

https://hrms-x9v2.onrender.com

For local development, it should point to:

http://localhost:5000

## Validations & Data Integrity Rules

* Employee ID must be unique
* Email must be unique and in a valid format
* Attendance cannot be marked for future dates
* Only one attendance record per employee per day
* Duplicate attendance blocked at:
  * Controller level
  * Database unique index level
* Deleting an employee removes all related attendance records

---

## API Summary

### Employees

POST   /employees
GET    /employees
DELETE /employees/:id

### Attendance
POST   /attendance
GET    /attendance/:empId
GET    /attendance/:empId?date=YYYY-MM-DD
GET    /attendance/today-summary
GET    /attendance/present-count
GET    /attendance/summary

Base URL (production):
https://hrms-x9v2.onrender.com

## Assumptions

* Single admin user (no authentication required)
* Attendance status is binary: Present / Absent
* Employee ID is entered manually by the admin
* Dataset size is small (no pagination implemented)

## Limitations

* No authentication/role system
* No employee edit/update (add + delete only)
* No attendance edit — duplicate same-day entries are blocked instead
* Payroll and leave management are out of scope

## Deployment Notes

* Frontend is deployed on Netlify
* Backend API is deployed on Render
* Database is hosted on MongoDB Atlas
* CORS is enabled for the Netlify frontend domain
* Environment variables are configured securely on Render

## Author

Developed as a full-stack coding assignment demonstrating:

* REST API design
* Database modeling
* Validation & constraints
* Professional UI
* Deployment readiness

---
