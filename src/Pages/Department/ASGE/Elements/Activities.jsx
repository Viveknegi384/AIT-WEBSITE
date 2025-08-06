import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  Induction1,
  Induction2,
  Induction3,
} from "../../../../components/DepartData/AsgeDepartmentData/AsgeActivitydata/AsgeActivityData";
function Activities() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Activities
      </h1>

      <div>
        <MultiplePdfCard
          items={Induction1}
          heading='Induction Program 2023-24'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={Induction2}
          heading='Induction Program 2022-23'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={Induction3}
          heading='Induction Program 2021-22'
          HeadingColor='text-sub_heading'></MultiplePdfCard>
      </div>
    </div>
  );
}

export default Activities;
