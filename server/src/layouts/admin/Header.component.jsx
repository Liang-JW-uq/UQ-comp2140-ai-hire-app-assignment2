import { Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";

/**
 * 
 * https://getbootstrap.com/docs/5.3/components/navbar/ 
 *
*/


function Header() {
  // access to theme and toggler
  const { theme, toggleTheme } = useTheme();

  return (
      <nav className="navbar navbar-expand-lg sticky-top">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">AI Hire Dashboard</Link>

            {/* Hamburger */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Collapsible nav */}
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav me-auto">
                  <li className="nav-item"><Link className="nav-link" to="/admin/dashboard">Dashboard</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/admin/templates">Templates</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/admin/applicants">Applicants</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/admin/interviews">Interviews</Link></li>
                  <li className="nav-item"><Link className="nav-link" to="/admin/reviews">Reviews</Link></li>
                </ul>

                {/* Theme toggle button */}
                <button className="btn btn-theme-toggle" onClick={toggleTheme}>
                    {theme === "light" ? "Dark" : "Light"} Mode
                </button>
            </div>
          </div>
      </nav>
  );
}

export default Header;
