import { useEffect, useState } from "react";
import api from "../api";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [empCount, setEmpCount] = useState(0);
  const [presentToday, setPresentToday] = useState(0);
  const [absentToday, setAbsentToday] = useState(0);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const e = await api.get("/employees");
    setEmpCount(e.data.length);

    const t = await api.get("/attendance/today-summary");

    const present = t.data.find((x) => x._id === "Present");
    const absent = t.data.find((x) => x._id === "Absent");

    setPresentToday(present ? present.count : 0);
    setAbsentToday(absent ? absent.count : 0);
  };

  return (
    <Layout>
      <h2>Dashboard</h2>
      <p className="muted">Daily workforce overview</p>

      <div className="dash-grid">
        <div className="dash-card">
          <h4>Total Employees</h4>
          <p>{empCount}</p>
        </div>

        <div className="dash-card">
          <h4>Present Today</h4>
          <p>{presentToday}</p>
        </div>

        <div className="dash-card">
          <h4>Absent Today</h4>
          <p>{absentToday}</p>
        </div>
      </div>
    </Layout>
  );
}
