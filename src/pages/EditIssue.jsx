import { useParams } from "react-router-dom";
import { useIssue } from "../context/IssueContext";
import { useState } from "react";

const EditIssue = () => {

  const { id } = useParams();

  const { issues, updateIssue } =
    useIssue();

  const issue =
    issues.find(
      (item) =>
        item.id === Number(id)
    ) || {};

  const [title, setTitle] =
    useState(issue.title);

  const submitHandler = (e) => {

    e.preventDefault();

    updateIssue({
      ...issue,
      title,
    });

    alert("Updated");
  };

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <h2>Edit Issue</h2>

        <form
          onSubmit={submitHandler}
        >

          <input
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="form-control"
          />

          <button
            className="btn btn-primary mt-3"
          >
            Update
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditIssue;