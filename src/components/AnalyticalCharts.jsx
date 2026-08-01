import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { useIssue } from "../context/IssueContext";

const COLORS = [
  "#ff9800",
  "#2196f3",
  "#4caf50",
];

const AnalyticsChart = () => {

  const { issues } = useIssue();

  const pending = issues.filter(
    (item) =>
      item.status === "Pending"
  ).length;

  const progress = issues.filter(
    (item) =>
      item.status === "In Progress"
  ).length;

  const resolved = issues.filter(
    (item) =>
      item.status === "Resolved"
  ).length;

  const data = [
    {
      name: "Pending",
      value: pending,
    },
    {
      name: "In Progress",
      value: progress,
    },
    {
      name: "Resolved",
      value: resolved,
    },
  ];

  return (
    <div className="card p-4">

      <h4 className="text-center">
        Issue Analytics
      </h4>

      <PieChart
        width={400}
        height={300}
      >

        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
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

    </div>
  );
};

export default AnalyticsChart;