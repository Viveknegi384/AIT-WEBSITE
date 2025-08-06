import React, { useState, useEffect } from "react";
import DataGridDemo from "../../../../../components/Tables/RollTable";
import { rows } from "../../../../../data/DepartmentData/ITDepartmentData/Roll/SEITB";
// import {getAllStudentRoll} from "../../../../services/operations/studentRollAPI"

const SEITBRoll = () => {
  // const [roll, setRoll] = useState([]);

  // useEffect(() => {
  //   getAllStudentRoll()
  //     .then((result) => setRoll(result.filter(student => (student.departId === 'IT' && student.year === 'SE'))))
  //     .catch((error) => console.error("Error fetching Student Results:", error));
  // }, []);
  return (
    <div>
      <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  );
};

export default SEITBRoll;
