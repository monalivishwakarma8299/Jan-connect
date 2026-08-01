import Sidebar from "../components/Sidebar";
import { useIssue } from "../context/IssueContext";

import {
  FaClipboardList,
  FaCheckCircle,
  FaClock,
  FaSpinner,
} from "react-icons/fa";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { issues } = useIssue();

  const total = issues.length;

  const pending = issues.filter(
    (item) => item.status === "Pending"
  ).length;

  const progress = issues.filter(
    (item) => item.status === "In Progress"
  ).length;

  const resolved = issues.filter(
    (item) => item.status === "Resolved"
  ).length;

  const data = [
    { name: "Pending", value: pending },
    { name: "In Progress", value: progress },
    { name: "Resolved", value: resolved },
  ];

  const COLORS = ["#ff6b6b", "#4dabf7", "#51cf66"];

  return (
    <div className="d-flex">
      <Sidebar />

      <div
        className="container-fluid p-4"
        style={{
          background: "#f4f7fc",
          minHeight: "100vh",
        }}
      >
        {/* Hero Section */}

        <div
          className="mb-4 p-4"
          style={{
            background:
              "linear-gradient(135deg,#0d6efd,#6610f2)",
            borderRadius: "20px",
            color: "white",
          }}
        >
          <h2>👋 Welcome to JanConnect</h2>
          <p className="mb-0">
            Track community issues and monitor
            complaint resolutions.
          </p>
        </div>

        {/* Stats Cards */}

        <div className="row g-4 mb-4">
          <div className="col-md-3">
            <div
              className="card border-0 shadow"
              style={{
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg,#667eea,#764ba2)",
                color: "white",
              }}
            >
              <div className="card-body text-center">
                <FaClipboardList size={35} />
                <h2 className="mt-3">{total}</h2>
                <p>Total Issues</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card border-0 shadow"
              style={{
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg,#ff9966,#ff5e62)",
                color: "white",
              }}
            >
              <div className="card-body text-center">
                <FaClock size={35} />
                <h2 className="mt-3">{pending}</h2>
                <p>Pending Issues</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card border-0 shadow"
              style={{
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg,#36d1dc,#5b86e5)",
                color: "white",
              }}
            >
              <div className="card-body text-center">
                <FaSpinner size={35} />
                <h2 className="mt-3">{progress}</h2>
                <p>In Progress</p>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div
              className="card border-0 shadow"
              style={{
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg,#11998e,#38ef7d)",
                color: "white",
              }}
            >
              <div className="card-body text-center">
                <FaCheckCircle size={35} />
                <h2 className="mt-3">{resolved}</h2>
                <p>Resolved Issues</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pie Chart + Summary */}

        <div className="row g-4">
          <div className="col-lg-7">
            <div
              className="card border-0 shadow"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body">
                <h4 className="text-center mb-4">
                  Issue Status Overview
                </h4>

                <ResponsiveContainer
                  width="100%"
                  height={350}
                >
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={120}
                      dataKey="value"
                      paddingAngle={5}
                      label
                    >
                      {data.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={
                            COLORS[
                              index % COLORS.length
                            ]
                          }
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Summary Box */}

          <div className="col-lg-5">
            <div
              className="card border-0 shadow h-100"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body">
                <h4 className="mb-4">
                  Quick Summary
                </h4>

                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>Total Issues</span>
                    <strong>{total}</strong>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>Pending</span>
                    <strong>{pending}</strong>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>In Progress</span>
                    <strong>{progress}</strong>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <span>Resolved</span>
                    <strong>{resolved}</strong>
                  </div>
                </div>

                <hr />

                <h5 className="text-success">
                  Resolution Rate
                </h5>

                <h2>
                  {total > 0
                    ? Math.round(
                        (resolved / total) * 100
                      )
                    : 0}
                  %
                </h2>

                <p className="text-muted">
                  Community issues resolved
                  successfully.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Issues */}

        <div className="card border-0 shadow mt-4">
          <div className="card-body">
            <h4 className="mb-3">
              Recent Complaints
            </h4>

            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Issue</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {issues
                    .slice(-5)
                    .reverse()
                    .map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>
                          <span
                            className={`badge ${
                              item.status ===
                              "Resolved"
                                ? "bg-success"
                                : item.status ===
                                  "Pending"
                                ? "bg-warning text-dark"
                                : "bg-primary"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {issues.length === 0 && (
                <p className="text-center text-muted">
                  No issues available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;