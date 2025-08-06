import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const AnimatedNavLink = ({ link, className, onClick }) => {
  const location = useLocation();

  const isActive = link.path === '/' 
    ? location.pathname === '/' 
    : location.pathname.startsWith(link.start || link.path);

  return (
    <NavLink
      to={link.path}
      className={({ isActive: navLinkIsActive }) =>
        `nav-link ${className} ${isActive || navLinkIsActive ? "active" : ""}`
      }
      onClick={onClick}
    >
      {link.name}
    </NavLink>
  );
};

export default AnimatedNavLink;
