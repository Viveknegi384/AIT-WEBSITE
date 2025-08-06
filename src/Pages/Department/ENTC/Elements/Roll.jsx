import React from "react";
import { Outlet } from "react-router-dom";

import EntcRollNav from "../../../../components/Navbar/RollNavigation/EntcRollNav";

function Roll() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Student Roll & Counselor (2024-2025)
      </h1>
      <EntcRollNav></EntcRollNav>
      <Outlet></Outlet>
    </div>
  );
}

export default Roll;
