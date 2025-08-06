import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import { timeTable } from "../../../../data/DepartmentData/ITDepartmentData/timeTable";

function Timetable() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Timetable</h1>
      <PdfTable items={timeTable} />
    </div>
  );
}

export default Timetable;
