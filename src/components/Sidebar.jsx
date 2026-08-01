import {
  FaHome,
  FaPlusCircle,
  FaList,
  FaUser,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="sidebar p-3">

      <h3 className="text-center mb-4">
        JanConnect
      </h3>

      <ul className="list-unstyled">

        <li className="mb-3">
          <Link to="/dashboard" className="side-link">
            <FaHome /> Dashboard
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/report" className="side-link">
            <FaPlusCircle /> Report Issue
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/issues" className="side-link">
            <FaList /> All Issues
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/myissues" className="side-link">
            <FaUser /> My Issues
          </Link>
        </li>

        {user?.role === "admin" && (
          <li className="mb-3">
            <Link to="/admin" className="side-link">
              <FaChartBar /> Admin Panel
            </Link>
          </li>
        )}

        <li>
          <button
            onClick={handleLogout}
            className="btn btn-danger w-100"
          >
            <FaSignOutAlt /> Logout
          </button>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;