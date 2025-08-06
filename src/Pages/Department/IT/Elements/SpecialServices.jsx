import React from "react";
import MultiLinkCard from "../../../../components/Cards/MultiLinkCard";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  items,
  items1,
} from "../../../../data/DepartmentData/ITDepartmentData/specialServices";

function SpecialServices() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Special Services
      </h1>
      <MultiLinkCard
        items={items}
        heading='Youtube Channels'
        HeadingColor={"text-sub_heading"}></MultiLinkCard>
      <MultiplePdfCard
        items={items1}
        heading='HPC Computing facility'
        HeadingColor={"text-sub_heading"}></MultiplePdfCard>
    </div>
  );
}

export default SpecialServices;
