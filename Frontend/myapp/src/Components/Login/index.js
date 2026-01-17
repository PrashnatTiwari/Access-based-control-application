import { Component } from "react";
import Cookies from "js-cookie";
import { Redirect, Link } from "react-router-dom";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

class Login extends Component {
  state = {
    name: "",
    password: "",
    showSubmit: true,
    errorMsg: "",
  };

  onClickRegisterbtn = () => {
    this.setState({
      showSubmit: true,
    });
    alert("Refresh the page");
  };

  onSubmitSuccess = (jwtToken, message) => {
    this.setState({ showSubmit: true, errorMsg: message });
    alert("Refresh the page");
    const { history } = this.props;
    Cookies.set("jwtToken", jwtToken, {
      expires: 1,
    });
    history.replace("/");
  };

  onSubmitFailure = (message) => {
    this.setState({ showSubmit: true, errorMsg: message });
  };

  onSubmitLoginForm = async (event) => {
    event.preventDefault();
    const { name, password } = this.state;
    const userDetails = { name, password };
    const url = "http://localhost:5000/login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwtToken, data.message);
    } else {
      this.onSubmitFailure(data.message);
    }
  };

  onChangePassword = (event) => {
    this.setState({
      password: event.target.value,
    });
  };

  onChangeName = (event) => {
    this.setState({
      name: event.target.value,
    });
  };
  render() {
    const { name, password, showSubmit, errorMsg } = this.state;

    const jwtToken = Cookies.get("jwtToken");

    if (jwtToken !== undefined) {
      return <Redirect to="/" />;
    }

    return (
      <div className="main-container-2">
        <div className="register-main-container">
          <div className="image-container">
            <img
              src="https://res.cloudinary.com/dlpf8fdvi/image/upload/v1768112416/Screenshot_2026-01-11_114915_elfw89.png"
              alt="register-image"
              className="register-image"
            />
          </div>
          <div className="register-card-container-2">
            <h1 className="register-heading text-center">Welcome Back</h1>
            <img
              src="https://res.cloudinary.com/dlpf8fdvi/image/upload/v1768128219/Pngtree_user_login_or_authenticate_icon_5089976_s5tnjw.png"
              className="login-logo"
              alt="login-logo"
            />
            <form className="col g-2 mt-3" onSubmit={this.onSubmitLoginForm}>
              <div className="col-md-12">
                <label htmlFor="validationCustom01" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom01"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={this.onChangeName}
                />
              </div>

              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom03" className="form-label">
                  Password
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom03"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={this.onChangePassword}
                />
              </div>
              <div className="col-12 mt-3">
                <button className="btn btn-primary login-button" type="submit">
                  Login to Account
                </button>
                <Link to="/register">
                  <button
                    className="btn btn-primary register-button"
                    onClick={this.onClickRegisterbtn}
                  >
                    Create Account
                  </button>
                </Link>
                {showSubmit && <p className="error-messages">{errorMsg}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
