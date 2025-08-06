import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { HostelData } from "../../../../data/AboutAIT/HostelData";
import { HostelImage } from "../../../../assets/Images/AboutUsImages/index";
import Norbot from "../../../../components/Button/Norbot";

import getFilePath from "../../../../utils/getFilePath.js";
import {
  hostel,
  hostelStatus,
} from "../../../../../public/files/AboutUs/Hostel/index";

const Hostel = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={HostelData}
        heading="Hostel"
        img={HostelImage}
      ></HeadingPhotoPara>
      <br />
      <div className="flex gap-4">
        <Norbot
          title="Hostel State as on Sep 22"
          link={getFilePath(hostelStatus)}
        ></Norbot>
        <Norbot title="Learn More" link={getFilePath(hostel)}></Norbot>
      </div>
    </div>
  );
};

export default Hostel;
