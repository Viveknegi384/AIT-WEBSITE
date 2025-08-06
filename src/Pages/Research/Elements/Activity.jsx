import React from "react";
import {
  ResearchActivity,
  FDP,
} from "../../../data/ResearchData/ResearchActivityData";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
const Activity = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Activities
      </h1>
      <div>
        <p className='text-gray_color text-h3 font-medium text-justify'>
          Immerse yourself in a world of innovation and discovery as you explore
          the diverse range of research activities propelling our institution
          forward.
        </p>
        <br />
        <MultiplePdfCard
          items={ResearchActivity}
          heading='Activities'
          HeadingColor='text-sub_heading'></MultiplePdfCard>
        <MultiplePdfCard
          items={FDP}
          heading='FDP Conducted'
          HeadingColor='text-sub_heading'></MultiplePdfCard>
      </div>
    </div>
  );
};

export default Activity;
