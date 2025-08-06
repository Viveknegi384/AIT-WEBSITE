import React from "react";
import AccTable from "../../../../components/Tables/acctable";
import {
  aacmeetingdata,
  aacdeptdata,
} from "../../../../data/DepartmentData/CompDepartmentData/aac";

function AAC() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        AAC & Dept Meeting
      </h1>
      <h2 className='text-h2 font-bold text-sub_heading mb-5'>
        AAC Meeting Minutes
      </h2>
      <AccTable aacdata={aacmeetingdata}></AccTable>
      <h2 className='text-h2 font-bold text-sub_heading my-5'>
        Department Meeting Minutes
      </h2>
      <AccTable aacdata={aacdeptdata}></AccTable>
    </div>
  );
}

export default AAC;
