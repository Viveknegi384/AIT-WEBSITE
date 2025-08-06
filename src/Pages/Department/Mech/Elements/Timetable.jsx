import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import { items } from "../../../../data/DepartmentData/MechDepartmentData/timeTable";

function Timetable() {
  return (
    <div className=''>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center '>
        Timetable
      </h1>
      <PdfTable items={items} />
    </div>
  );
}

export default Timetable;
