import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

const StoreCard = (props) => {
  const { storeDetails } = props;
  const { name, email, address, rating } = storeDetails;
  return (
    <div className="store-card-container">
      <h5 className="card-heading">{name}</h5>
      <p className="card-address">{address}</p>
      <p>{`Email: ${email}`}</p>
      <p>
        Rating: <span className="card-rating">5.0</span>
      </p>
    </div>
  );
};

export default StoreCard;
