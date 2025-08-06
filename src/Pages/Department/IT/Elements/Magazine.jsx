import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import {
  items,
  activityMagazines,
} from "../../../../data/DepartmentData/ITDepartmentData/magazine.js";

function Magazine() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Technical Magazine
      </h1>
      <PdfTable items={items} />
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center mt-4'>
        Activity Magazine
      </h1>
      <PdfTable items={activityMagazines} />
    </div>
  );
}

export default Magazine;
