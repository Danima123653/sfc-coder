import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/images/1.png";

const Header = () => {
  const navigate = useNavigate();

  // Get user data from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user);

  // Check if user is logged in (fullName exists in localStorage)
  const isLoggedIn = user && user.fullName;

  // Logout function to remove user from localStorage and navigate to login page
  const handleLogout = () => {
    // Remove user from localStorage
    localStorage.removeItem("user");

    // Navigate to the login page
    navigate("/"); // Assuming "/login" is the path for your login page
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Logo" height="70px" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon custom-toggler"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-4">
            <li className="nav-item">
              <Link to="/" className="nav-link text-white fw-bold">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link text-white fw-bold">
                About us
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/gallery" className="nav-link text-white fw-bold">
                Gallery
              </Link>
            </li>
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle text-white fw-bold"
                to="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
              >
                Events
              </Link>
              <ul className="dropdown-menu bg" aria-labelledby="navbarDropdown">
                <li>
                  <Link className="dropdown-item a" to="/eventdetail">
                    Event Details
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/feedback">
                Feedback
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white fw-bold" to="/contact">
                Contact
              </Link>
            </li>

            {/* Display Welcome message if user is logged in */}
            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <span className="nav-link text-white">
                    Welcome, {user.fullName}
                  </span>
                </li>

                {/* Logout Button with custom styling */}
                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="nav-link text-white logout-btn"
                    style={{
                      backgroundColor: "#ff4d4d",  // Red background for logout
                      border: "none",
                      padding: "8px 16px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

            {/* If not logged in, show Login Link */}
            
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
