import { Component } from "react";
import StoreCard from "../storeCard";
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

class UserHome extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    storeList: [],
    searchInput: "",
  };

  componentDidMount() {
    this.getStoreList();
  }
  onchangeSearchInput = (event) => {
    this.setState({
      searchInput: event.target.value,
    });
  };
  getStoreList = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    });
    const url = "http://localhost:5000/stores";
    const jwtToken = Cookies.get("jwtToken");
    const options = {
      method: "GET",
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (response.status === 200) {
      this.setState({
        storeList: data,
        apiStatus: apiStatusConstants.success,
      });
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
        errMsg: data.message,
      });
    }
  };

  renderSuccessView = () => {
    const { storeList, searchInput } = this.state;
    const filteredList = storeList.filter((eachItem) =>
      eachItem.name.includes(searchInput)
    );
    return (
      <>
        <div className="user-addStore-main-container">
          <h1 className="store-heading">All Stores</h1>
          <a href="/newStore">
            <button className=" btn btn-success add-store-button">
              Add Store
            </button>
          </a>
        </div>
        <div className="search-container">
          <input
            type="search"
            className="search"
            value={searchInput}
            onChange={this.onchangeSearchInput}
            placeholder="Search For Stores"
          />
        </div>
        <div className="store-list-main-container">
          {filteredList.map((eachItem) => {
            return <StoreCard key={eachItem.id} storeDetails={eachItem} />;
          })}
        </div>
      </>
    );
  };
  renderLoadingView = () => (
    <div className="products-loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  );

  renderFailureView = () => {
    const { errMsg } = this.state;
    return (
      <div className="products-error-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
          alt="all-products-error"
          className="products-failure-img"
        />
        <h1 className="product-failure-heading-text text-white">Oops! {errMsg}</h1>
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
      <div className="user-home-main-container">
        <Navbar />
        {this.renderAllProducts()}
      </div>
    );
  }
}

export default UserHome;
