import { withRouter } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = (props) => {
  const onClickLogout = () => {
    const { history } = props;
    Cookies.remove("jwtToken");
    history.push("/login");
  };
  return (
    <nav class="navbar navbar-expand-lg navbar-container">
      <div class="container-fluid">
        <a class="navbar-brand" id="navbar-heading" href="/">
          Store Rating App
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div class="navbar-nav">
            <a class="nav-link" href="/admin/dashboard" id="navbar-links">
              Admin Dashboard
            </a>
            <a class="nav-link" href="/newStore" id="navbar-links">
              Add Stores
            </a>
            <a class="nav-link " href="/ratings" id="navbar-links">
              My Ratings
            </a>
            <a class="nav-link " href="/newUser" id="navbar-links">
              Add User
            </a>
            <a class="nav-link " href="/changePassword" id="navbar-links">
              Change Password
            </a>
          </div>
        </div>
        <button
          className="btn btn-warning"
          onClick={onClickLogout}
          id="logoutButton"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default withRouter(Navbar);
