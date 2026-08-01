import Sidebar from "../components/Sidebar";
import { useIssue } from "../context/IssueContext";
import { useAuth } from "../context/AuthContext";

const MyIssues = () => {

  const { issues, deleteIssue } = useIssue();

  const { user } = useAuth();

  const myIssues = issues.filter(
    (item) => item.createdBy === user.email
  );

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container p-4">

        <h2>My Issues</h2>

        <div className="row">

          {myIssues.map((item) => (

            <div
              className="col-md-4 mt-4"
              key={item.id}
            >

              <div className="card p-3">

                <h5>{item.title}</h5>

                <p>{item.description}</p>

                <p>
                  <strong>Status:</strong>
                  {" "}
                  {item.status}
                </p>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    deleteIssue(item.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      </div>
    </div>
  );
};

export default MyIssues;