import { useEffect, useState } from "react";
import api from "../api";
import Layout from "../components/Layout";

export default function Employees() {
  const [list, setList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({});
  const [presentMap, setPresentMap] = useState({});


  const load = async () => {
  const r = await api.get("/employees");
  setList(r.data);

  const p = await api.get("/attendance/present-count");

  const map = {};
  p.data.forEach(x => {
    map[x._id] = x.count;
  });

  setPresentMap(map);
};


  useEffect(() => {
    load();
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();
    setErrors({});

    const f = e.target;

    try {
      await api.post("/employees", {
        employeeId: f.id.value,
        fullName: f.name.value,
        email: f.email.value,
        department: f.dept.value,
      });

      f.reset();
      setShowForm(false);
      load();
    } catch (err) {
      if (err.response?.data?.field) {
        setErrors({
          [err.response.data.field]: err.response.data.message,
        });
      } else {
        alert(err.response?.data?.message || "Error adding employee");
      }
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete employee?")) return;
    await api.delete(`/employees/${id}`);
    load();
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h2>Employees</h2>
          <p className="muted">Manage employee records</p>
        </div>

        <button onClick={() => setShowForm(!showForm)}>
          + Add Employee
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h3>Add Employee</h3>

          <form onSubmit={addEmployee} className="emp-form">
            <input name="id" placeholder="Employee ID" />
            {errors.employeeId && (
              <p className="err">{errors.employeeId}</p>
            )}

            <input name="name" placeholder="Full Name" />
            {errors.fullName && (
              <p className="err">{errors.fullName}</p>
            )}

            <input name="email" placeholder="Email" />
            {errors.email && (
              <p className="err">{errors.email}</p>
            )}

            <input name="dept" placeholder="Department" />
            {errors.department && (
              <p className="err">{errors.department}</p>
            )}

            <button>Add</button>
          </form>
        </div>
      )}

      <div className="card table-card">
        <table className="emp-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Present Days</th>
              <th>Date Joined</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {list.map((e) => (
              <tr key={e._id}>
                <td>{e.employeeId}</td>
                <td>{e.fullName}</td>
                <td>{e.email}</td>
                <td>{e.department}</td>
                <td>{presentMap[e.employeeId] || 0}</td>
                <td>
                  {new Date(e.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }
                  )}
                </td>

                <td>
                  <button
                    className="icon-btn danger"
                    onClick={() => remove(e._id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
