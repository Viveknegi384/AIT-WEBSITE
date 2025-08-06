import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import { achieve } from "../../../../components/DepartData/MechDepartmentData/AchievementData/AchievementData";

function Achievements() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Achievements / Messages
      </h1>

      <MultiplePdfCard
        items={achieve}
        HeadingColor={"text-sub_heading"}></MultiplePdfCard>
    </div>
  );
}

export default Achievements;
