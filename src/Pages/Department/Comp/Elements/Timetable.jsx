import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import { CompTimeTable } from "../../../../data/DepartmentData/CompDepartmentData/timeTable";

function Timetable() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Timetable
      </h1>
      <PdfTable items={CompTimeTable} />
    </div>
  );
}

export default Timetable;
