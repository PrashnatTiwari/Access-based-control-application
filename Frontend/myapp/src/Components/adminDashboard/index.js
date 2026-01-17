import { Component } from "react";
import Cookies from "js-cookie";
import Loader from "react-loader-spinner";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../navbar";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
};

class AdminDahboard extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    usersList: [],
    errMsg: "",
    totalUsers: "",
    totalStores: "",
    totalratings: "",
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
    const url = "http://localhost:5000/adminData";
    const url1 = "http://localhost:5000/usersCount";
    const url2 = "http://localhost:5000/storesCount";
    const url3 = "http://localhost:5000/ratingsCount";
    const jwtToken = Cookies.get("jwtToken");
    const options = {
      method: "GET",
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    };
    const [response, response1, response2, response3] = await Promise.all([
      fetch(url, options),
      fetch(url1, options),
      fetch(url2, options),
      fetch(url3, options),
    ]);
    const [data, data1, data2, data3] = await Promise.all([
      response.json(),
      response1.json(),
      response2.json(),
      response3.json(),
    ]);

    console.log(data);
    console.log(data1);
    console.log(data2);
    console.log(data3);

    if (response.status === 200) {
      this.setState({
        usersList: data,
        totalUsers: data1[0].totalUsers,
        totalStores: data2[0].storesCount,
        totalratings: data3[0].ratingsCount,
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
    const { usersList, totalStores, totalratings, totalUsers, searchInput } =
      this.state;
    const filterUserList = usersList.filter((eachItem) => {
      return eachItem.name.includes(searchInput);
    });
    return (
      <div className="owner-data-container">
        <h1 className="owner-heading">Admin Dashboard</h1>
        <div className="card-flex-container">
          <div className="owner-dasboard-card-container">
            <h5 className="total-user">Total Users</h5>
            <p>Total number of users</p>
            <p className="total-user total-paragraph">{totalUsers}</p>
          </div>
          <div className="owner-dasboard-card-container">
            <h5 className="total-stores">Total Stores</h5>
            <p>Total number of stores</p>
            <p className="total-stores total-paragraph">{totalStores}</p>
          </div>
          <div className="owner-dasboard-card-container">
            <h5 className="total-ratings">Total Ratings</h5>
            <p>Total number of ratings</p>
            <p className="total-ratings total-paragraph">{totalratings}</p>
          </div>
        </div>
        <h3 className="owner-heading">List of Users</h3>
        <div className="search-containers">
          <input
            type="search"
            className="searches"
            value={searchInput}
            onChange={this.onchangeSearchInput}
            placeholder="Search For Users"
          />
        </div>
        <div className="list-own-store-main-container">
          <div className="store-list-column-container">
            <p>NAME</p>
            <p>Email</p>
            <p>ADDRESS</p>
            <p>Role</p>
          </div>
          <div className="user-list-column-container">
            {filterUserList.map((eachItem) => {
              return (
                <div className="list-store" key={eachItem.id}>
                  <p>{eachItem.name}</p>
                  <p>{eachItem.email}</p>
                  <p>{eachItem.address}</p>
                  <p>{eachItem.role}</p>
                </div>
              );
            })}
          </div>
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
    const { errMsg } = this.state;
    return (
      <div className="products-error-view-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
          alt="all-products-error"
          className="products-failure-img"
        />
        <h1 className="product-failure-heading-text text-white">
          Oops! {errMsg}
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
      <div className="owner-dashboard-main-container">
        <Navbar />
        {this.renderAllProducts()}
      </div>
    );
  }
}

export default AdminDahboard;
