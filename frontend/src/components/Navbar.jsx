import { Link } from "react-router-dom";

export default function Navbar(){
  return (
    <div className="navbar">
      <h2>HR Console</h2>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/attendance">Attendance</Link>
      </div>
    </div>
  );
}
