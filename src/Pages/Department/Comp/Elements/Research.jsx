import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  Grants,
  mou,
  OngoingResearch,
  PaperByFaculty,
  PaperByStudent,
  Patents,
  summary,
} from "../../../../data/DepartmentData/CompDepartmentData/research";

import FourColTable from "../../../../components/Tables/FourColTable";
import Col6withPdf from "../../../../components/Tables/Col6withPdf";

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

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Publication
        </h2>

        <MultiplePdfCard
          items={PaperByStudent}
          heading='Paper Published by Students'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={PaperByFaculty}
          heading='Paper Published by Faculty'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={OngoingResearch}
          heading='Ongoing Research'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={Patents}
          heading='Patents'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={Grants}
          heading='Grants'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        {/* <MultiplePdfCard items={OngoingResearch} heading='Ongoining Research' HeadingColor='text-gray_color'></MultiplePdfCard> */}

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Publications Summary
        </h2>
        <FourColTable
          items={summary}
          col1='Year'
          col2='National Conferences'
          col3='International Conferences'
          col4='Internalional Journals'></FourColTable>

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>MoU</h2>
        <Col6withPdf
          items={mou}
          col1='Sr No.'
          col2='Academic Year'
          col3='Name of the organization'
          col4='Year of Signing MoU'
          col5='Duration of MoU'
          col6='Link to the relative document'></Col6withPdf>
      </div>
    </div>
  );
}

export default Research;
