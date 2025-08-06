import React from "react";
import DataGridDemo from "../../../../../components/Tables/RollTable";
import { rows } from "../../../../../data/DepartmentData/CompDepartmentData/Roll/TEA";

const TECompA = () => {
  return (
    <div>
      <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  );
};

export default TECompA;
