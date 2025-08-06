import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { Shopingdata } from "../../../../data/AboutAIT/ShopingData";
import { ComplexImage } from "../../../../assets/Images/AboutUsImages/index";
const Shopping = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={Shopingdata}
        heading='Shopping Complex'
        img={ComplexImage}></HeadingPhotoPara>
    </div>
  );
};

export default Shopping;
