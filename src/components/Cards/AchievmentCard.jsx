import "../Cards/style.css";
import PropTypes from "prop-types";

const AchievmentCard = ({ heading, description, imgURL }) => (
  <div className="card bg-center rounded-lg overflow-hidden">
    <img src={imgURL} alt={heading} className="card-image" />
    <div className="card-content">
      <h2 className="card-title">{heading}</h2>
      <p className="card-body min-h-20 flex items-center">{description}</p>
    </div>
  </div>
);

AchievmentCard.propTypes = {
  heading: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imgURL: PropTypes.string.isRequired,
};

export default AchievmentCard;
