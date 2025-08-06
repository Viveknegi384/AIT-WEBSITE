import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { medical } from "../../../../data/AboutAIT/MedicalData";
import { MiroomImage } from "../../../../assets/Images/AboutUsImages/index";

const Medical = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={medical}
        heading='Medical'
        img={MiroomImage}></HeadingPhotoPara>
    </div>
  );
};

export default Medical;
