import React from "react";
import {
  AsgePublication,
  CompPublication,
  EntcPublication,
  ItPublication,
  MechPublication,
} from "../../../data/ResearchData/PublicationData";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
const Publication = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Publications</h1>
      <div>
        <p className='text-gray_color text-h3 font-medium'>
          Technical Papers in Journals and Conferences published by the faculty
          and students based on the Research work
        </p>
        <br />
        <MultiplePdfCard
          items={EntcPublication}
          heading='Electronics and Telecommunication'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={ItPublication}
          heading='Information Technology'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={MechPublication}
          heading='Mechanical Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={CompPublication}
          heading='Computer Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>

        <MultiplePdfCard
          items={AsgePublication}
          heading='Applied Science and General Engineering'
          HeadingColor='text-sub_heading'></MultiplePdfCard>
      </div>
    </div>
  );
};

export default Publication;
