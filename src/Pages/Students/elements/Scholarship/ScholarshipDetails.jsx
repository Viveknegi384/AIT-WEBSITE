import React from "react";
// import TwoColumnPdf from "../../../../components/Tables/TwoColumnPdf";
import {
  Columns,
  ScholarDetail,
} from "../../../../data/StudentData/ScholorshipDetailsData";
// import Table from "../../../../components/Tables/Table";
import PdfTable from "../../../../components/Tables/TwoColumnPdf";

const ScholarshipDetails = () => {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        ScholarshipDetails
      </h1>
      <PdfTable columns={Columns} items={ScholarDetail} rowsPerPage={10} />
    </div>
  );
};

export default ScholarshipDetails;
