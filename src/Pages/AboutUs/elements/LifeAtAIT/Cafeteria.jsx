import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { cafeData } from "../../../../data/AboutAIT/CafeteriaData";
import { OacImage } from "../../../../assets/Images/AboutUsImages/index";
const Cafeteria = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={cafeData}
        heading='Cafeteria'
        img={OacImage}></HeadingPhotoPara>
    </div>
  );
};

export default Cafeteria;
