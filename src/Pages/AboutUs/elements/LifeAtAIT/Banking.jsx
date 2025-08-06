import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";

import { AtmImage } from "../../../../assets/Images/AboutUsImages/index";
import { AtmData } from "../../../../data/AboutAIT/BankingData";
const Banking = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={AtmData}
        heading='Banking'
        img={AtmImage}></HeadingPhotoPara>
    </div>
  );
};

export default Banking;
