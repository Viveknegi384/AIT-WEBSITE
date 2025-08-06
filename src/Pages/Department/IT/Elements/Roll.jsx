import React from "react";
import DataGridDemo from "../../../../components/Tables/RollTable";
import RollNav from "../../../../components/Navbar/RollNavigation/RollNav";
import { Outlet } from "react-router-dom";

function Roll() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Student Roll & Counselor (2024-2025)
      </h1>
      <RollNav></RollNav>
      <Outlet></Outlet>
    </div>
  );
}

export default Roll;
