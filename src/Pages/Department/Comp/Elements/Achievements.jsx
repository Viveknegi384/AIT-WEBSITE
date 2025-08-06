import {
  akshayRajputRegimentTrophy,
  amtulRajshekharMemorialTrophy,
  HackED,
  swagatikaBestAllRoundStudent,
} from "../../../../../public/files/departments/Comp/Achievements/index";

import AchievmentCard from "../../../../components/Cards/AchievmentCard";

function Achievements() {
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Achievements / Messages
      </h1>

      <div className="text-base font-medium">
        <div className="shadow-box_shadow py-3 px-8  rounded-xl">
          <ul className="list-disc">
            <li>
              Department of Computer Engineering got NBA accreditation of 3
              years.
            </li>
            <li>
              Recently received research grant of Rs. 7 Cr from central
              government.
            </li>
            <li>
              Faculty have published 40 research papers and 8 patents since July
              2019.
            </li>
          </ul>
        </div>
        <br />
        <div className="shadow-box_shadow py-3 px-8 rounded-xl">
          <ul className="list-disc">
            <li>
              Arjun Dashrath (SE Comp) won the Best Research Paper Award in
              conference ‘Indian Engineering Congress’.
            </li>
            <li>First Position at Smart India Hackathon 2020.</li>
          </ul>
        </div>
        <br /> <br />
        <div className="flex flex-wrap gap-8">
          <AchievmentCard
            heading={"Award for all-around performance"}
            description={
              "Ms. Sawgatika Sahoo (BE Comp) received the award of COAS best all-around student."
            }
            imgURL={swagatikaBestAllRoundStudent}
          ></AchievmentCard>

          <AchievmentCard
            heading={"Received Rajput Regiment trophy"}
            description={
              "Rajput Regiment trophy for best innovation is received by Akshay Sharma (BE Comp)."
            }
            imgURL={akshayRajputRegimentTrophy}
          ></AchievmentCard>

          <AchievmentCard
            heading={"Received the G Rajshekhar Memorial Trophy"}
            description={
              "Ms. Amtul Maswara (BE Comp) received the G Rajshekhar Memorial Trophy (Best sport person)."
            }
            imgURL={amtulRajshekharMemorialTrophy}
          ></AchievmentCard>

          <AchievmentCard
            heading={"First in GDS Hackathon"}
            description={
              "First Position at Hackpions – EY GDS Hackathon organized by EY Global, HackEd Hackathon [National Hackathon] and HackTU 2.0 organised by Thapar Institute of Technology, Patiala in 2021."
            }
            imgURL={HackED}
          ></AchievmentCard>
        </div>
      </div>
    </div>
  );
}

export default Achievements;
