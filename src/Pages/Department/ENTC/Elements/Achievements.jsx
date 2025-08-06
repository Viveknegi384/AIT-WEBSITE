import React from "react";
import AchievmentCard from "../../../../components/Cards/AchievmentCard";
import {
  BestTechnicalStaffAward,
  MreAshokKatole,
  RollingTrophy,
} from "../../../../../public/files/departments/Entc/Achievements/index";

function Achievements() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Achievements / Messages
      </h1>
      <div className="flex  gap-8 flex-wrap ">
        <AchievmentCard
          heading={"Awarded"}
          description={
            " Best Technical Staff Award to Mr. Pravin Sangle AY: 2022-23"
          }
          imgURL={BestTechnicalStaffAward}
        ></AchievmentCard>
        <AchievmentCard
          heading={"Awarded"}
          description={
            "Mr. Ashok Katole, Technical Assistant, ETC Dept has been awarded : The GoC in C, South Command Commendation card on the occasion of Army Day (2021-22)"
          }
          imgURL={MreAshokKatole}
        ></AchievmentCard>

        <AchievmentCard
          heading={"Awarded by The Rolling Trophy"}
          description={
            "Ms Divya Bharti, SE E&TC was awarded the Rolling Trophy for Best Girl student GOC-in-C."
          }
          imgURL={RollingTrophy}
        ></AchievmentCard>
      </div>
      <br /> <br />
      <div className="font-medium text-base shadow-box_shadow py-3 px-8 rounded-xl">
        <ul className="list-disc ">
          <li>
            Akash Saxena, SE E&TC won 1st prize in Hackathon, Beach Hack on
            Devfolio
          </li>
          <li>
            Amit Joshi, Ayush Mani Tripathi & Priya Pandey, TE E&TC won Smart
            India Hackathon 2020 (Hardware Edition) with prize money of Rs. 1
            Lakh, Government of Goa
          </li>
          <li>
            Shuvam Kumar, TE E&TC won 1st prize in Great Hackathon `18,
            Hackerearth.
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Achievements;
