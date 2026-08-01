import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useIssue } from "../context/IssueContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ReportIssue = () => {

  const { addIssue } = useIssue();
  const { user } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    priority: "Medium",
  });

  const submitHandler = (e) => {

    e.preventDefault();

    addIssue({
      ...form,
      id: Date.now(),
      status: "Pending",
      createdBy: user.email,
      createdAt: new Date().toLocaleDateString(),
    });

    alert("Issue Added Successfully");

    navigate("/myissues");
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container p-4">

        <h2>Report Issue</h2>

        <form
          className="card p-4 mt-4"
          onSubmit={submitHandler}
        >

          <input
            className="form-control mb-3"
            placeholder="Issue Title"
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />

          <select
            className="form-control mb-3"
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
          >
            <option>Select Category</option>
            <option>Road</option>
            <option>Water</option>
            <option>Street Light</option>
            <option>Garbage</option>
          </select>

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            rows="4"
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <input
            className="form-control mb-3"
            placeholder="Location"
            onChange={(e) =>
              setForm({
                ...form,
                location: e.target.value,
              })
            }
          />

          <select
  className="form-control"
  defaultValue="Medium"
  onChange={(e) =>
    setForm({
      ...form,
      priority: e.target.value,
    })
  }
>
  <option value="Low">Low</option>
  <option value="Medium">Medium</option>
  <option value="High">High</option>
</select>

          <button className="btn btn-primary">
            Submit Issue
          </button>

        </form>
      </div>
    </div>
  );
};

export default ReportIssue;