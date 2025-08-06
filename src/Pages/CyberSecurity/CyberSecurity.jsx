import React, { useEffect } from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import {
  Citizen,
  CyberAlert,
  Instruction,
} from "../../data/CyberSecurity/CyberSecurityData";
import MultiplePdfCard from "../../components/Cards/MultiplePdfCard";

const CyberSecurity = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <TopPhoto
        title="Cyber Security/ Crime Awareness"
        description={`"Fortifying Digital Frontiers/ Empowering Vigilance and Safety"`}
      />

      <div className="max-w-[1536px] mx-auto overflow-hidden">
        <div className="mt-24  sm:px-36 px-4">
          <MultiplePdfCard
            items={CyberAlert}
            heading="Cyber Alert"
            HeadingColor="text-sub_heading"
          />
          <MultiplePdfCard
            items={Instruction}
            heading="General Instructions"
            HeadingColor="text-sub_heading"
          />
          <MultiplePdfCard
            items={Citizen}
            heading="Citizen Manual For National Cybercrime Reporting Portal"
            HeadingColor="text-sub_heading"
          />
        </div>
      </div>
    </div>
  );
};

export default CyberSecurity;
