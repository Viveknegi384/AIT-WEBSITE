import React from "react";
import CompRollNav from "../../../../components/Navbar/RollNavigation/CompRollNav";
import { Outlet } from "react-router-dom";

function Roll() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Student Roll & Counselor (2024-2025)
      </h1>
      <CompRollNav></CompRollNav>
      <Outlet></Outlet>
    </div>
  );
}

export default Roll;
