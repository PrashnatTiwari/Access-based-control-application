import { Component } from "react";
import RatingsData from "../ratingsData";
import Loader from "react-loader-spinner";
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

class Ratings extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    ratingList: [],
    errorMsg: "",
  };
  componentDidMount() {
    this.getRatingList();
  }
  onchangeSearch = (event) => {
    this.setState({
      searchInput: event.target.value,
    });
  };
  getRatingList = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    });
    const url = "http://localhost:5000/ratingsData";
    const jwtToken = Cookies.get("jwtToken");
    const options = {
      method: "GET",
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
    if (response.status === 200) {
      this.setState({
        ratingList: data,
        apiStatus: apiStatusConstants.success,
      });
    } else {
      this.setState({
        errorMsg: data.message,
        apiStatus: apiStatusConstants.failure,
      });
    }
  };
  renderSuccessView = () => {
    const { ratingList, searchInput } = this.state;
    const searchList = ratingList.filter((eachItem) =>
      eachItem.userName.includes(searchInput)
    );
    return (
      <div className="ratings-data-main-container">
        <h1 className="rating-headings">My Ratings</h1>
        <input
          type="search"
          className="search-input"
          value={searchInput}
          onChange={this.onchangeSearch}
          placeholder="Search For Ratings"
        />
        <div className="rating-list-container">
          <div className="rating-column-container">
            <p>User Name</p>
            <p>Store Name</p>
            <p>Rating</p>
            <p>DATE</p>
          </div>
          {ratingList.map((eachItem) => {
            return <RatingsData key={eachItem.id} ratingDetails={eachItem} />;
          })}
        </div>
      </div>
    );
  };
  renderLoadingView = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  );

  renderFailureView = () => {
    const {errorMsg} = this.state
    return (
      <div className="products-error-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
          alt="all-products-error"
          className="products-failure-img"
        />
        <h1 className="product-failure-heading-text text-white">
          Oops! {errorMsg}
        </h1>
        <p className="products-failure-description">
          This section is only available to authorized users with specific
          roles. Your current account does not have the required permissions.
        </p>
      </div>
    );
  };
  renderAllProducts = () => {
    const { apiStatus } = this.state;

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView();
      case apiStatusConstants.failure:
        return this.renderFailureView();
      case apiStatusConstants.inProgress:
        return this.renderLoadingView();
      default:
        return null;
    }
  };
  render() {
    return (
      <div className="ratings-main-container">
        <Navbar />
        {this.renderAllProducts()}
      </div>
    );
  }
}

export default Ratings;
