import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import { Examdetails } from "../../../../data/DepartmentData/CompDepartmentData/examSchedule";

function Schedule() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Exam Schedule
      </h1>
      <PdfTable items={Examdetails}></PdfTable>
    </div>
  );
}

export default Schedule;
