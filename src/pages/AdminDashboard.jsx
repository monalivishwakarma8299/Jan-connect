
import { useIssue } from "../context/IssueContext";

import Sidebar from "../components/Sidebar";
import AnalyticsChart from "../components/AnalyticalCharts";

const AdminDashboard = () => {
  const {
    issues,
    updateIssue,
    deleteIssue,
  } = useIssue();

  const changeStatus = (issue, status) => {
    updateIssue({
      ...issue,
      status,
    });
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container-fluid p-4">

        <h2 className="mb-4">
          Admin Dashboard
        </h2>

        <div className="row mb-5">

          <div className="col-md-6">
            <AnalyticsChart />
          </div>

        </div>

        <div className="card p-4">

          <h4>Manage Issues</h4>

          <table className="table mt-3">

            <thead>
              <tr>
                <th>Title</th>
                <th>User</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {issues.map((issue) => (

                <tr key={issue.id}>

                  <td>{issue.title}</td>

                  <td>{issue.createdBy}</td>

                  <td>

                    <select
                      className="form-select"
                      value={issue.status}
                      onChange={(e) =>
                        changeStatus(
                          issue,
                          e.target.value
                        )
                      }
                    >
                      <option>
                        Pending
                      </option>

                      <option>
                        In Progress
                      </option>

                      <option>
                        Resolved
                      </option>

                    </select>

                  </td>

                  <td>

                    <button
                      className="btn btn-danger"
                      onClick={() =>
                        deleteIssue(issue.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;