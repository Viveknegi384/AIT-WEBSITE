import React from "react";
import FacultyCard from "../Cards/FacultyCard";
import MultiplePdfCard from "../Cards/MultiplePdfCard";

function FacultyComponent({ data }) {
  const { faculty, staff, summary } = data;
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7">Faculty & Staff</h1>
      <div>
        <h2 className="text-sub_heading font-bold text-h2 mb-3">
          List of Faculty
        </h2>
        <FacultyCard branch={faculty}></FacultyCard>
        <br />
        <div>
          <h2 className="text-sub_heading font-bold text-h2 mb-3">
            List of Staff
          </h2>
          <FacultyCard branch={staff}></FacultyCard>
        </div>
        <br />
        <div>
          <h2 className="text-sub_heading font-bold text-h2 mb-3">
            Faculty Summary
          </h2>
          <MultiplePdfCard items={summary}></MultiplePdfCard>
        </div>
      </div>
    </div>
  );
}

export default FacultyComponent;
