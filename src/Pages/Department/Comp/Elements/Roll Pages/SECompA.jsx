import React from "react";
import DataGridDemo from "../../../../../components/Tables/RollTable";
import { rows } from "../../../../../data/DepartmentData/CompDepartmentData/Roll/SEA";

const SECompA = () => {
  return (
    <div>
      <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  );
};

export default SECompA;
