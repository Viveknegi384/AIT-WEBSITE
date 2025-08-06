import React from "react";
import DataGridDemo from "../../../../components/Tables/RollTable";
import MechRollNav from "../../../../components/Navbar/RollNavigation/MechRollNav";
import { Outlet } from "react-router-dom";

function Roll() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Student Roll & Counselor (2024-2025)
      </h1>
      <MechRollNav></MechRollNav>
      <Outlet></Outlet>
    </div>
  );
}

export default Roll;
