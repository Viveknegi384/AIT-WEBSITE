import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { motion, useAnimation, useInView } from "framer-motion";

const DepartmentCards = (props) => {
  return (
    <NavLink to={`/department/${props.deplink}`}>
      <div className="w-80 h-36 flex flex-col justify-between items-center text-center transition-transform duration-300 ease-in-out hover:scale-[102%] hover:shadow-box_shadow group">
        <div className="mt-4">
          <img src={props.image} className="w-10" alt="logo" />
        </div>
        <div className="w-full flex flex-col items-center justify-center mb-10 text-heading">
          <p className="font-medium transition-all duration-300 group-hover:font-bold group-hover:text-current relative">
            {props.title}
            <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-current opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </p>
        </div>
      </div>
    </NavLink>
  );
};

DepartmentCards.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  deplink: PropTypes.string.isRequired,
};
export default DepartmentCards;
