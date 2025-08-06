import React from "react";
import DataGridDemo from "../../../../components/Tables/RollTable";
import AsgeRollNav from "../../../../components/Navbar/RollNavigation/AsgeRollNav";
import { Outlet } from "react-router-dom";

function Roll() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Student Roll & Counselor (2024-2025)
      </h1>
      <AsgeRollNav></AsgeRollNav>
      <Outlet></Outlet>
    </div>
  );
}

export default Roll;
