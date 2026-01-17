import { Component } from "react";
import Cookies from "js-cookie";
import Navbar from "../navbar";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

class ChangePassword extends Component {
  state = {
    oldPassword: "",
    newPassword: "",
    showSubmit: false,
    errorMsg: "",
  };

  onSubmitSuccess = (message) => {
    this.setState({
      showSubmit: true,
      errorMsg: message,
    });
  };

  onSubmitFailure = (message) => {
    this.setState({ showSubmit: true, errorMsg: message });
  };

  onClickResetButton = () => {
    this.setState({
      oldPassword: "",
      newPassword: "",
      showSubmitError: false,
      errorMsg: "",
    });
  };

  onChangeOldPassword = (event) => {
    this.setState({
      oldPassword: event.target.value,
    });
  };

  onChangeNewPassword = (event) => {
    this.setState({
      newPassword: event.target.value,
    });
  };

  submitForm = async (event) => {
    event.preventDefault();
    const { oldPassword, newPassword } = this.state;
    const userDetails = { oldPassword, newPassword };
    const url = "http://localhost:5000/changePassword";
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
    if (response.status === 200) {
      this.onSubmitSuccess(data.message);
    } else {
      this.onSubmitFailure(data.message);
    }
  };

  render() {
    const { oldPassword, newPassword, showSubmit, errorMsg } = this.state;
    return (
      <div className="change-password-main-container">
        <Navbar />
        <div className="new-store-data-container">
          <h1 className="new-store-headings">Change Password</h1>
          <div className="store-form-containeres">
            <form className="col g-2 mt-3 form" onSubmit={this.submitForm}>
              <div className="col-md-12">
                <label htmlFor="validationCustom01" className="form-label">
                  Old Password
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom01"
                  required
                  placeholder="Enter Old Password"
                  value={oldPassword}
                  onChange={this.onChangeOldPassword}
                />
              </div>
              <div className="col-md-12 mt-2">
                <label htmlFor="validationCustom02" className="form-label">
                  New Password
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom02"
                  required
                  placeholder="Enter New Password"
                  value={newPassword}
                  onChange={this.onChangeNewPassword}
                />
              </div>
              <div className="col-12 mt-2">
                <button
                  className="btn btn-primary create-store-buttons"
                  type="submit"
                >
                  Change Password
                </button>
                <button
                  className="btn btn-success reset-store-buttons"
                  type="click"
                  onClick={this.onClickResetButton}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
          {showSubmit && <p className="error-message">{errorMsg}</p>}
        </div>
      </div>
    );
  }
}

export default ChangePassword;
