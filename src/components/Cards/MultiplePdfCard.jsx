import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const MultiplePdfCard = ({ items, heading, HeadingColor }) => {
  return (
    <div className="mb-4">
      <div
        className={`shadow-box_shadow py-2 px-4 rounded-2xl font-medium mb-6 text-base`}
      >
        {heading && (
          <h2 className={`${HeadingColor} font-semibold text-xl`}>{heading}</h2>
        )}
        {items.map((item, id) => (
          <div key={id} className="py-3 flex">
            <FontAwesomeIcon
              icon="fa-solid fa-arrow-up-right-from-square"
              style={{ color: "#0c2695" }}
              className="hover:cursor-pointer mt-1 mr-2"
            />
            <Link
              to={item.link}
              className="text-blue-500 hover:text-blue-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

MultiplePdfCard.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      link: PropTypes.string.isRequired,
    })
  ).isRequired,
  heading: PropTypes.string,
  HeadingColor: PropTypes.string,
};

export default MultiplePdfCard;
