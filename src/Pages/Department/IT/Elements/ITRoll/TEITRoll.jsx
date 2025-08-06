import React, { useState, useEffect } from "react";
import DataGridDemo from "../../../../../components/Tables/RollTable";
import { rows } from "../../../../../data/DepartmentData/ITDepartmentData/Roll/TEIT";
// import {getAllStudentRoll} from "../../../../services/operations/studentRollAPI"

const TEITRoll = () => {
  // const [roll, setRoll] = useState([]);

  // useEffect(() => {
  //   getAllStudentRoll()
  //     .then((result) => setRoll(result.filter(student => (student.departId === 'IT' && student.year === 'TE'))))
  //     .catch((error) => console.error("Error fetching Student Results:", error));
  // }, []);
  return <DataGridDemo rows={rows}></DataGridDemo>;
};

export default TEITRoll;
