import React from "react";
import {
  faculty,
  staff,
  summary,
} from "../../../../data/DepartmentData/ITDepartmentData/facultyData";

import FacultyComponent from "../../../../components/Department/FacultyComponent";

function Faculty() {
  return <FacultyComponent data={{ faculty, staff, summary }} />;
}

export default Faculty;
