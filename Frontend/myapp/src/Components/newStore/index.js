import { Component } from "react";
import Cookies from "js-cookie";
import Navbar from "../navbar";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
};

class NewStore extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    name: "",
    email: "",
    address: "",
    showSubmitError: false,
    errorMsg: "",
  };

  onClickResetButton = () => {
    this.setState({
      name: "",
      email: "",
      address: "",
      showSubmitError: false,
      errorMsg: "",
    });
  };

  onSubmitSuccess = (message) => {
    console.log(message);
  };

  onSubmitFailure = (message) => {
    this.setState({ showSubmitError: true, errorMsg: message });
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
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    });
    event.preventDefault();
    const { name, email, address } = this.state;
    const userDetails = { name, email, address };
    const url = "http://localhost:5000/newStore";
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
    const { name, email, address, showSubmitError, errorMsg } = this.state;
    return (
      <div className="new-store-main-container">
        <Navbar />
        <div className="new-store-data-container">
          <h1 className="new-store-headings">Add New Store</h1>
          <div className="store-form-containers">
            <form className="col g-2 mt-3 form" onSubmit={this.submitForm}>
              <div className="col-md-12">
                <label htmlFor="validationCustom01" className="form-label">
                  Store Name*
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="validationCustom01"
                  required
                  placeholder="Enter Store Name"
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
                  placeholder="store@example.com"
                  value={email}
                  onChange={this.onChangeEmail}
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
                  placeholder="Enter Store address"
                  value={address}
                  onChange={this.onChangeAddress}
                />
              </div>
              <div className="col-12 mt-2">
                <button
                  className="btn btn-primary create-store-buttons"
                  type="submit"
                >
                  Create store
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
          {showSubmitError && <p className="error-message">{errorMsg}</p>}
        </div>
      </div>
    );
  }
}

export default NewStore;
