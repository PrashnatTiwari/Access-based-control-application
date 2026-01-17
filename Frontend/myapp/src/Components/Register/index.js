import { Component } from "react";
import { withRouter } from "react-router-dom";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

class Register extends Component {
  state = {
    name: "",
    email: "",
    password: "",
    address: "",
    role: "",
    showSubmit: false,
    errorMsg: "",
  };

  onSubmitSuccess = (message) => {
    this.setState({ showSubmit: true, errorMsg: message });
    const { history } = this.props;
    history.replace("/login");
  };

  onSubmitFailure = (message) => {
    this.setState({ showSubmit: true, errorMsg: message });
  };

  onChangeUsername = (event) => {
    this.setState({ name: event.target.value });
  };

  onChangeEmail = (event) => {
    this.setState({ email: event.target.value });
  };

  onChangePassword = (event) => {
    this.setState({ password: event.target.value });
  };

  onChangeAddress = (event) => {
    this.setState({ address: event.target.value });
  };
  onChangeRole = (event) => {
    this.setState({ role: event.target.value });
  };
  submitForm = async (event) => {
    event.preventDefault();
    const { name, email, password, address, role } = this.state;
    const userDetails = { name, email, password, address, role };
    const url = "http://localhost:5000/register";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (response.status === "200") {
      this.onSubmitSuccess(data.message);
    } else {
      this.onSubmitFailure(data.message);
    }
  };

  render() {
    const { name, email, password, address, showSubmit, errorMsg, role } =
      this.state;
    return (
      <div className="main-container">
        <div className="register-main-container">
          <div className="image-container">
            <img
              src="https://res.cloudinary.com/dlpf8fdvi/image/upload/v1768112214/Screenshot_2026-01-11_114549_icjtrp.png"
              alt="register-image"
              className="register-image"
            />
          </div>
          <div className="register-card-container">
            <h1 className="register-heading text-center">
              Create Your Account
            </h1>
            <form className="col g-2 mt-3" onSubmit={this.submitForm}>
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
                  onChange={this.onChangeUsername}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom02" className="form-label">
                  Email Address
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom02"
                  required
                  placeholder="Type your email"
                  value={email}
                  onChange={this.onChangeEmail}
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
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom04" className="form-label">
                  Address
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom04"
                  required
                  placeholder="Type your address"
                  value={address}
                  onChange={this.onChangeAddress}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom05" className="form-label">
                  Role
                </label>
                <select
                  className="form-select"
                  aria-label="Default select example"
                  id="validationCustom05"
                  required
                  onChange={this.onChangeRole}
                  value={role}
                >
                  <option value="Admin">Admin</option>
                  <option value="User">User</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>
              <div className="col-12 mt-3">
                <button className="btn btn-primary" type="submit">
                  Create Account
                </button>
                {showSubmit && (
                  <p className="error-message text-center">{errorMsg}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(Register);
