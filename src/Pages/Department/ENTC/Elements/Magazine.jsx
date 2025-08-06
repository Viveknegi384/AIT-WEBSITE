import React from "react";
import PdfTable from "../../../../components/Tables/pdftable";
import { items } from "../../../../data/DepartmentData/EntcDepartmentData/magazine";

function Magazine() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Magazine
      </h1>
      <PdfTable items={items} />
    </div>
  );
}

export default Magazine;
