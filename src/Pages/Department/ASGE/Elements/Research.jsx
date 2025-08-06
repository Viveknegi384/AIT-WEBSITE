import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  Publication,
  Patents,
} from "../../../../components/DepartData/AsgeDepartmentData/AsgeResearchData/AsgeResearchData";

function Research() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Research & Development
      </h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>
          Paper/ Patents Presented/ Published by Staff
        </p>

        <MultiplePdfCard
          items={Publication}
          heading='Publication'
          HeadingColor='text-sub_heading'
        />
        <MultiplePdfCard
          items={Patents}
          heading='Patents'
          HeadingColor='text-sub_heading'
        />
      </div>
    </div>
  );
}

export default Research;
