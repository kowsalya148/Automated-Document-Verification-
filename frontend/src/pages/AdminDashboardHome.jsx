import { useEffect, useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis
} from "recharts";
import "../styles/Admin.css";

const COLORS = ["#4CAF50", "#F44336"];

function AdminDashboardHome() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    fetch("http://localhost:5001/api/admin/dashboard-stats")
      .then(res => res.json())
      .then(data => setStats(data));

  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  /* ================= PIE DATA ================= */

  const pieData = [
    { name: "REAL", value: stats.realDocs },
    { name: "FAKE", value: stats.fakeDocs }
  ];

  return (
    <div className="admin-main">

      <h2>Admin Dashboard</h2>

      {/* ================= TOP CARDS ================= */}

      <div className="stats-grid">

        <div className="stat-card">
          Total Users
          <br />
          <b>{stats.totalUsers}</b>
        </div>

        <div className="stat-card">
          Total Documents
          <br />
          <b>{stats.totalDocs}</b>
        </div>

        <div className="stat-card pending">
          Manual Review
          <br />
          <b>{stats.manualPending}</b>
        </div>

      </div>

      {/* ================= PIE CHART ================= */}

      <div className="chart-box">

        <h3>Real vs Fake Documents</h3>

        <PieChart width={400} height={300}>

          <Pie
            data={pieData}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
          >
            {pieData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>

      </div>

      {/* ================= LINE CHART ================= */}

      <div className="chart-box">

        <h3>Daily Upload Count</h3>

        <LineChart
          width={600}
          height={300}
          data={stats.dailyUploads}
        >

          <XAxis dataKey="_id" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#673AB7"
          />

        </LineChart>

      </div>

    </div>
  );
}

export default AdminDashboardHome;