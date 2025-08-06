import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import Col2Table from "../../../../components/Tables/Col2Table";
import Col6withPdf from "../../../../components/Tables/Col6withPdf";
import {
  aicte,
  item,
  modrob,
  patents,
  items,
  mou,
} from "../../../../data/DepartmentData/ITDepartmentData/research";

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
          items={item}
          heading='Publication'
          HeadingColor='text-sub_heading'
        />
        <MultiplePdfCard
          items={patents}
          heading='Patents'
          HeadingColor='text-sub_heading'
        />
        <MultiplePdfCard
          items={aicte}
          heading='AICTE/ BCUD Grants'
          HeadingColor='text-sub_heading'
        />
        <MultiplePdfCard
          items={modrob}
          heading='MODROB/ FDP Grants/ Conference Grants'
          HeadingColor='text-sub_heading'
        />
        <Col2Table
          items={items}
          Col1='Research Grant Agency'
          Col2='Amt In Rupees'></Col2Table>
        <br />
        <br />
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
