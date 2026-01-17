import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

const RatingsData = (props) => {
  const { ratingDetails } = props;
  const { userName, storeName, rating, createdAt } = ratingDetails;
  return (
    <ul className="rating-column-container">
      <li>
        <p>{userName}</p>
      </li>
        <li className="store-column ml-2">
          <p>{storeName}</p>
        </li>
      <li>
        <p>{rating}</p>
      </li>
      <li>
        <p>{createdAt}</p>
      </li>
    </ul>
  );
};

export default RatingsData;
