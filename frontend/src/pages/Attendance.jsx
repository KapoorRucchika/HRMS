import { useEffect, useState } from "react";
import api from "../api";
import Layout from "../components/Layout";

export default function Attendance() {
  const [mode, setMode] = useState("mark");
  const [employees, setEmployees] = useState([]);
  const [empId, setEmpId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterDate, setFilterDate] = useState("");


  useEffect(() => {
    api
      .get("/employees")
      .then((r) => setEmployees(r.data))
      .catch(() => alert("Failed to load employees"));
  }, []);

  const submitAttendance = async () => {
    if (!empId || !date) {
      alert("Select employee and date");
      return;
    }

    const todayStr = new Date().toISOString().split("T")[0];

    if (date > todayStr) {
      alert("Future attendance cannot be marked");
      return;
    }

    try {
      await api.post("/attendance", {
        employeeId: empId,
        date,
        status,
      });

      alert("Attendance saved");
      setDate("");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Attendance already exists for this date"
      );
    }
  };

  const loadRecords = async (id, dateParam = filterDate) => {
    setEmpId(id);
    if (!id) {
      setRecords([]);
      return;
    }

    try {
      setLoading(true);

      let url = `/attendance/${id}`;
      if (dateParam) {
        url += `?date=${dateParam}`;
      }

      const r = await api.get(url);
      setRecords(r.data);

    } catch {
      alert("Failed to load records");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Layout>
      <div className="card">
        <h2>Attendance</h2>

        <div className="switcher">
          <button
            type="button"
            className={mode === "mark" ? "switch active" : "switch"}
            onClick={() => setMode("mark")}
          >
            Mark Attendance
          </button>

          <button
            type="button"
            className={mode === "view" ? "switch active" : "switch"}
            onClick={() => setMode("view")}
          >
            View Attendance
          </button>
        </div>

        {mode === "mark" && (
          <div className="card">
            <h3>Mark Attendance</h3>

            <p className="muted">
              Select an employee and mark their attendance for a specific date.
            </p>

            <label>Employee</label>
            <br />

            <select
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
            >
              <option value="">Select employee</option>
              {employees.map((e) => (
                <option key={e._id} value={e.employeeId}>
                  {e.fullName} ({e.employeeId})
                </option>
              ))}
            </select>

            <br />
            <br />

            <label>Date</label>
            <br />

            <input
              type="date"
              value={date}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => {
                const selected = e.target.value;
                const today = new Date().toISOString().split("T")[0];

                if (selected > today) {
                  alert("Future attendance cannot be marked");
                  return;
                }

                setDate(selected);
              }}
            />

            <br />
            <br />

            <label>Status</label>

            <div className="status-row">
              <label className="status-option">
                <input
                  type="radio"
                  name="status"
                  value="Present"
                  checked={status === "Present"}
                  onChange={() => setStatus("Present")}
                />
                <span>Present</span>
              </label>

              <label className="status-option">
                <input
                  type="radio"
                  name="status"
                  value="Absent"
                  checked={status === "Absent"}
                  onChange={() => setStatus("Absent")}
                />
                <span>Absent</span>
              </label>
            </div>

            <button onClick={submitAttendance}>
              Submit Attendance
            </button>
          </div>
        )}

        {mode === "view" && (
          <div className="card">
            <h3>View Attendance</h3>

            <p className="muted">
              Select an employee to view their attendance history.
            </p>

            <select onChange={e => loadRecords(e.target.value, filterDate)}>
              <option value="">Select employee</option>
              {employees.map((e) => (
                <option key={e._id} value={e.employeeId}>
                  {e.fullName} ({e.employeeId})
                </option>
              ))}
            </select>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => {
                setFilterDate(e.target.value);
                loadRecords(empId, e.target.value);
              }}
            />

            <table className="att-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {loading && (
                  <tr>
                    <td colSpan="2" className="empty-row">
                      Loading records...
                    </td>
                  </tr>
                )}

                {!loading && !empId && (
                  <tr>
                    <td colSpan="2" className="empty-row">
                      Please select an employee to see their records.
                    </td>
                  </tr>
                )}

                {!loading && empId && records.length === 0 && (
                  <tr>
                    <td colSpan="2" className="empty-row">
                      No attendance records found for this employee.
                    </td>
                  </tr>
                )}

                {!loading &&
                  records.length > 0 &&
                  records.map((r) => (
                    <tr key={r._id}>
                      <td>
                        {new Date(r.date).toLocaleDateString()}
                      </td>
                      <td>{r.status}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}
