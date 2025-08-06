import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { plant } from "../../../../data/AboutAIT/WaterPlantData";
import { WaterPlantImage } from "../../../../assets/Images/AboutUsImages/index";

const RO = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={plant}
        heading='RO Water Plant'
        img={WaterPlantImage}></HeadingPhotoPara>
    </div>
  );
};

export default RO;
