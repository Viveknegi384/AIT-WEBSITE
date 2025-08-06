import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { SportData } from "../../../../data/AboutAIT/SportData";
import { SportImages } from "../../../../assets/Images/AboutUsImages/index";
const Sports = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={SportData}
        heading='Sports & Gym Facilities'
        img={SportImages}></HeadingPhotoPara>
    </div>
  );
};

export default Sports;
