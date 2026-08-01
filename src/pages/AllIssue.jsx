import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useIssue } from "../context/IssueContext";

const AllIssues = () => {
  const { issues } = useIssue();

  const [search, setSearch] = useState("");

  const filtered = issues.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid p-4">
        <h2>All Issues</h2>

        <input
          className="form-control mb-3"
          placeholder="Search Issue"
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="table table-striped mt-4">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.category}</td>
                <td>{item.location}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllIssues;