import React from "react";
import {
  AsgePatents,
  CompPatent,
  EntcPatent,
  ItPatent,
  MechPatent,
} from "../../../data/ResearchData/PatentsData";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
const Patents = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Patents/Copyrights
      </h1>
      <div>
        <p className='text-gray_color text-h3 font-medium'>
          Patents And Copyrights By Different Departments
        </p>
        <br />
        <MultiplePdfCard
          items={EntcPatent}
          heading='Electronics and Telecommunication'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={ItPatent}
          heading='Information Technology'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={MechPatent}
          heading='Mechanical Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={CompPatent}
          heading='Computer Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={AsgePatents}
          heading='Applied Science and General Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>
      </div>
    </div>
  );
};

export default Patents;
