import React from "react";
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable";
import {
  Col1,
  Col2,
  Col3,
  Data,
  ItIndustrial,
  ItInternship,
  CompInternship,
  MechIndustrial,
  MechInternship,
  EntcIndustrial,
  EntcInternship,
  EntcData,
} from "../../../data/ResearchData/IndustryCollaborationData";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
import BulletCard from "../../../components/Cards/BulletCard";
const IndustryCollaboration = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Industry Collaboration
      </h1>

      <div>
        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Information & Technology
        </h2>
        <ThreeColumnTable items={Data} col1={Col1} col2={Col2} col3={Col3} />
        <MultiplePdfCard
          items={ItIndustrial}
          heading='Industrial Visits'
          HeadingColor='text-gray_color'></MultiplePdfCard>
        <MultiplePdfCard
          items={ItInternship}
          heading='Internships'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Computer Engineering
        </h2>
        <MultiplePdfCard
          items={CompInternship}
          heading='Internships'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Mechanical Engineering
        </h2>
        <MultiplePdfCard
          items={MechIndustrial}
          heading='Industrial Visits'
          HeadingColor='text-gray_color'></MultiplePdfCard>
        <MultiplePdfCard
          items={MechInternship}
          heading='Internships'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Electronics Engineering
        </h2>

        <BulletCard
          items={EntcData}
          heading='Electronics and Telecommunication'
          HeadingColor='text-sub_heading'></BulletCard>

        <MultiplePdfCard
          items={EntcIndustrial}
          heading='Industrial Visits'
          HeadingColor='text-gray_color'></MultiplePdfCard>
        <MultiplePdfCard
          items={EntcInternship}
          heading='Internships'
          HeadingColor='text-gray_color'></MultiplePdfCard>
      </div>
    </div>
  );
};

export default IndustryCollaboration;
