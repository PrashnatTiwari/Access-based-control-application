import { Component } from "react";
import Cookies from "js-cookie";
import Navbar from "../navbar";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

class AddUser extends Component {
  state = {
    name: "",
    email: "",
    address: "",
    password: "",
    role: "",
    message: "",
  };

  onClickResetButton = () => {
    this.setState({
      name: "",
      email: "",
      address: "",
      password: "",
      message: "",
    });
  };

  onChangePassword = (event) => {
    this.setState({ password: event.target.value });
  };

  onChangeRole = (event) => {
    this.setState({ role: event.target.value });
  };

  onChangeUsername = (event) => {
    this.setState({ name: event.target.value });
  };

  onChangeEmail = (event) => {
    this.setState({ email: event.target.value });
  };

  onChangeAddress = (event) => {
    this.setState({ address: event.target.value });
  };

  submitForm = async (event) => {
    event.preventDefault();
    const { name, email, password, address, role } = this.state;
    const userDetails = { name, email, address, password, role };
    const url = "http://localhost:5000/addUser";
    const jwtToken = Cookies.get("jwtToken");
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
    if (response.status === 200) {
      this.setState({
        message: data.message,
      });
    } else {
      this.setState({
        message: data.message,
      });
    }
  };

  render() {
    const { name, email, address, password, role, message } = this.state;
    return (
      <div className="new-store-main-container">
        <Navbar />
        <div className="new-store-data-containers">
          <h1 className="new-store-heading">Add New User</h1>
          <div className="store-form-container">
            <form className="col g-2 mt-3 form" onSubmit={this.submitForm}>
              <div className="col-md-12">
                <label htmlFor="validationCustom01" className="form-label">
                  User Name*
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom01"
                  required
                  placeholder="Enter User Name"
                  value={name}
                  onChange={this.onChangeUsername}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom02" className="form-label">
                  Email*
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom02"
                  required
                  placeholder="user@example.com"
                  value={email}
                  onChange={this.onChangeEmail}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom03" className="form-label">
                  Password*
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom03"
                  required
                  placeholder="Enter User Password"
                  value={password}
                  onChange={this.onChangePassword}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom04" className="form-label">
                  Address*
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom04"
                  required
                  placeholder="Enter User address"
                  value={address}
                  onChange={this.onChangeAddress}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom05" className="form-label">
                  Role*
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
              <div className="col-12 mt-2">
                <button
                  className="btn btn-warning create-store-button"
                  type="submit"
                >
                  Create User
                </button>
                <button
                  className="btn btn-danger reset-store-button"
                  type="click"
                  onClick={this.onClickResetButton}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
          <p className="error-message">{message}</p>
        </div>
      </div>
    );
  }
}

export default AddUser;
