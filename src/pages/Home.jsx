import { Link } from "react-router-dom";
import {
  FaUsers,
  FaCheckCircle,
  FaThumbsUp,
  FaMapMarkerAlt,
  FaLightbulb,
  FaTrash,
} from "react-icons/fa";

const Home = () => {
  return (
    <>
      {/* Navbar */}

      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
        <div className="container">

          <Link className="navbar-brand fw-bold fs-4" to="/">
            JanConnect
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div id="nav" className="collapse navbar-collapse">

            <ul className="navbar-nav mx-auto">

              <li className="nav-item">
                <a href="#home" className="nav-link">Home</a>
              </li>

              <li className="nav-item">
                <a href="#features" className="nav-link">Features</a>
              </li>

              <li className="nav-item">
                <a href="#about" className="nav-link">About</a>
              </li>

              <li className="nav-item">
                <a href="#contact" className="nav-link">Contact</a>
              </li>

            </ul>

            <Link to="/login" className="btn btn-outline-primary me-2">
              Login
            </Link>

            <Link to="/register" className="btn btn-primary">
              Sign Up
            </Link>

          </div>
        </div>
      </nav>

      {/* Hero Section */}

      <section id="home" className="hero-section">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <h1 className="display-3 fw-bold">
                Report Problems.
              </h1>

              <h1 className="display-4 text-success fw-bold">
                Improve Your Community.
              </h1>

              <p className="lead mt-4">
                Help your community by reporting local issues
                like road damage, garbage problems,
                water leakage, streetlight failures and more.
              </p>

              <div className="mt-4">

                <Link
                  to="/register"
                  className="btn btn-primary btn-lg me-3"
                >
                  Report an Issue
                </Link>

                <Link
                  to="/login"
                  className="btn btn-outline-dark btn-lg"
                >
                  View Issues
                </Link>

              </div>

            </div>

            <div className="col-lg-6 text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
                alt=""
                className="hero-img"
              />

            </div>

          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="container mb-5">

        <div className="row g-4">

          <div className="col-md-4">

            <div className="stats-box">

              <FaCheckCircle
                size={40}
                className="text-success mb-3"
              />

              <h2>1250+</h2>

              <p>Issues Resolved</p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="stats-box">

              <FaUsers
                size={40}
                className="text-primary mb-3"
              />

              <h2>5000+</h2>

              <p>Active Citizens</p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="stats-box">

              <FaThumbsUp
                size={40}
                className="text-warning mb-3"
              />

              <h2>98%</h2>

              <p>Satisfaction Rate</p>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section id="features" className="py-5 bg-white">

        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Why JanConnect?
          </h2>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="feature-card">

                <FaMapMarkerAlt
                  size={40}
                  className="text-primary"
                />

                <h4 className="mt-3">
                  Easy Reporting
                </h4>

                <p>
                  Report issues in just a few clicks.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="feature-card">

                <FaLightbulb
                  size={40}
                  className="text-warning"
                />

                <h4 className="mt-3">
                  Real-Time Tracking
                </h4>

                <p>
                  Track status of your issues.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="feature-card">

                <FaTrash
                  size={40}
                  className="text-success"
                />

                <h4 className="mt-3">
                  Better Community
                </h4>

                <p>
                  Together we create cleaner cities.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-dark text-white text-center p-4">

        <h5>JanConnect</h5>

        <p>
          Community Issue Reporting Platform
        </p>

      </footer>
    </>
  );
};

export default Home;