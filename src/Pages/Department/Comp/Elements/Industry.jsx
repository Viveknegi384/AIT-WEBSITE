import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import { Internships } from "../../../../data/DepartmentData/CompDepartmentData/industry";

function Industry() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Industry Institute Interaction
      </h1>
      <div className='font-medium text-base'>
        {/* <h2 className='text-sub_heading font-bold text-h2 my-4 '>MoUs</h2>
        <div className='shadow-box_shadow py-3 px-8 rounded-xl'>
          <ul className='list-disc'>
            <li>Texas Instruments provide Kits for IOT based applications</li>
            <li>Forty two Technology Innovations Pvt. Ltd .</li>
            <li>Red-Hat Technology</li>
            <li>Infosys Campus Connect</li>
            <li>Persistent system Ltd</li>
            <li>Wipro Mission 10x Faculty Training Programme</li>
            <li>Helium Ink</li>
            <li>Cyber Peace India Pvt Ltd</li>
            <li>Esec forte Technologies</li>
            <li>Placements and Internships with all the software companies</li>
            <ul className='list-disc mx-4'>
              <li>Microsoft</li>
              <li>TCS (TRDDC)</li>
              <li>Calsoft</li>
              <li>GS Lab</li>
              <li>Google</li>
            </ul>
          </ul>
        </div> */}

        <h2 className='text-sub_heading font-bold text-h2 my-4 mt-6 '>
          Internship Details
        </h2>
        <MultiplePdfCard items={Internships}></MultiplePdfCard>
      </div>
    </div>
  );
}

export default Industry;
