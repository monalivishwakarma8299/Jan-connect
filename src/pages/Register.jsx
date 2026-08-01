import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {

  const { register } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submitHandler = (e) => {

    e.preventDefault();

    register({
      ...form,
      id: Date.now(),
      role: "user",
    });

    alert("Registration Successful");

    navigate("/login");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h2 className="text-center mb-4">
          Register
        </h2>

        <form onSubmit={submitHandler}>

          <input
            type="text"
            placeholder="Name"
            className="form-control mb-3"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button className="btn btn-success w-100">
            Register
          </button>

        </form>

      </div>
    </div>
  );
};

export default Register;