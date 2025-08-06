import React from 'react';
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard';
import { Mou, patents, research } from '../../../../components/DepartData/MechDepartmentData/Research&Development/MechResearch';
import Col6withPdf from '../../../../components/Tables/Col6withPdf';

function Research() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Research & Development</h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>Paper/ Patents Presented/ Published by Staff</p>
        <MultiplePdfCard items={research} heading="Publication" HeadingColor='text-sub_heading' />
        <MultiplePdfCard items={patents} heading="Patents" HeadingColor='text-sub_heading' />

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>MoU</h2>
        <Col6withPdf items={Mou}  col1="Sr No." col2="Academic Year" col3='Name of the organization' col4='Year of Signing MoU'  col5='Duration of MoU' col6='Link to the relative document'></Col6withPdf>

        
      </div>
    </div>
  );
}

export default Research;
