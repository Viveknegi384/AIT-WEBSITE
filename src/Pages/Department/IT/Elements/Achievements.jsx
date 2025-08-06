import React from "react";
import achievements from "../../../../data/DepartmentData/ITDepartmentData/achievements";
import AchievmentCard from "../../../../components/Cards/AchievmentCard";

function Achievements() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Achievements / Messages
      </h1>
      <div className='flex gap-8 flex-wrap'>
        {achievements.map((achievement, index) => (
          <AchievmentCard
            key={index}
            heading={achievement.heading}
            description={achievement.description}
            imgURL={achievement.imgURL}
          />
        ))}
      </div>
    </div>
  );
}

export default Achievements;
