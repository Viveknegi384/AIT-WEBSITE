import React from "react";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
import {
  EntcFunded,
  ItFundedModrob,
  ItFundedAicte,
  MechFunded,
  CompFunded,
} from "../../../data/ResearchData/FundedProjectData";
MultiplePdfCard;
const FundedProjects = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Funded Projects
      </h1>
      <div>
        <p className='text-gray_color text-h3 font-medium'>
          Research grant received by the Institute from various organisations
          like AICTE, BCUD etc.
        </p>
        <br />
        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Electronics and Telecommunication
        </h2>
        <MultiplePdfCard items={EntcFunded}></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Information Technology
        </h2>
        <MultiplePdfCard
          items={ItFundedModrob}
          heading='MODROB/ FDP Grants/ Conference Grants'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={ItFundedAicte}
          heading='AICTE/ BCUD Grants'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Mechanical Engineering
        </h2>
        <MultiplePdfCard items={MechFunded}></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-2'>
          Computer Engineering
        </h2>
        <MultiplePdfCard items={CompFunded}></MultiplePdfCard>
      </div>
    </div>
  );
};

export default FundedProjects;
