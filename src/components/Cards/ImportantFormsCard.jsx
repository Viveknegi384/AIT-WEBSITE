import React from "react";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

const ImportantFormsCard = (props) => {
  return (
    <NavLink
      to={props.link}
      className="w-18 bg-white h-14 flex flex-col justify-center items-center text-center rounded-xl border shadow-xl transition-transform hover:scale-105 duration-100"
    >
      <div className="w-[320px] md:w-[400px] flex flex-row items-center justify-start p-4">
        <div className="">
          <img src={props.image} alt={props.title} className="h-8" />
        </div>
        <div className="px-4 py-2">
          <p className="text-heading text-sm">{props.title}</p>
        </div>
      </div>
    </NavLink>
  );
};

ImportantFormsCard.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default ImportantFormsCard;
