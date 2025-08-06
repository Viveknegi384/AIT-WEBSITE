import React from "react";
import DataGridDemo from "../../../../../components/Tables/RollTable";
import { rows } from "../../../../../data/DepartmentData/CompDepartmentData/Roll/BEA";

const BECompA = () => {
  return (
    <div>
      <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  );
};

export default BECompA;
