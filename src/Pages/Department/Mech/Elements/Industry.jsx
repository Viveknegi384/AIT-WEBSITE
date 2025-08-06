import React from 'react';
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard';
import { item } from '../../../../components/DepartData/MechDepartmentData/IndustryData/IndustryPdf';



function Industry() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Industry institute interaction</h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>Internships of Students</p>


        {/* <div className='shadow-box_shadow py-3 px-4 rounded-xl mt-4 mb-8'>
          <h2 className='text-sub_heading font-bold text-h3  '>MOUs Signed with Industry</h2>
          <ul className='list-disc ml-4'>
            <li>eSec Forte Technologies Pvt Ltd</li>
            <li>Forty two Technology Innovations Pvt. Ltd .</li>
            <li>Talent Sprint Pvt Ltd</li>
            <li>M/S Medyug Technology Pvt Ltd</li>
            <li>CopperCloud IOTech Pvt Ltd</li>
          </ul>
        </div> */}



        <MultiplePdfCard items={item} heading="Internship(Industrial Training)" HeadingColor='text-sub_heading' />
        
        
      </div>
    </div>
  );
}

export default Industry