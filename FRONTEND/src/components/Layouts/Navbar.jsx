import { Link } from "react-router-dom";
import { logout } from "../../services/auth.service";

const username = localStorage.getItem("username");

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Facegram
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/myprofile">
              @{username}
            </Link>
            <a className="nav-link" href="/login" onClick={logout}>
              Logout
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
