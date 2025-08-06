import React from "react";
import IIITable from "../../../../components/Tables/iiitable";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  tableitems,
  Internships,
  Collaborations,
  IndustrialVisits,
} from "../../../../data/DepartmentData/ITDepartmentData/industry";

function Industry() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Industry Institute Interaction
      </h1>
      <div className='font-medium'>
        <IIITable items={tableitems} />

        {/* <div className='shadow-box_shadow py-3 px-4 rounded-xl mt-4 '>
          <h2 className='text-sub_heading font-bold text-h3  '>MOUs Signed with Industry</h2>
          <ul className='list-disc ml-4'>
            <li>eSec Forte Technologies Pvt Ltd</li>
            <li>Forty two Technology Innovations Pvt. Ltd .</li>
            <li>Talent Sprint Pvt Ltd</li>
            <li>M/S Medyug Technology Pvt Ltd</li>
            <li>CopperCloud IOTech Pvt Ltd</li>
          </ul>
        </div> */}

        <div className='mt-8'>
          <MultiplePdfCard
            items={Internships}
            heading='Internships'
            HeadingColor='text-sub_heading'></MultiplePdfCard>

          <MultiplePdfCard
            items={Collaborations}
            heading='Collaborations/ linkages for Faculty and Student'
            HeadingColor='text-sub_heading'></MultiplePdfCard>

          <MultiplePdfCard
            items={IndustrialVisits}
            heading='Industrial Visits'
            HeadingColor='text-sub_heading'></MultiplePdfCard>
        </div>
      </div>
    </div>
  );
}

export default Industry;
