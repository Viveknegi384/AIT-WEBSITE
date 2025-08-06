import React from "react";
import { MessImages } from "../../../../assets/Images/AboutUsImages/index";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { MessPara } from "../../../../data/AboutAIT/MessData";
const Mess = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={MessPara}
        img={MessImages}
        heading='Mess'></HeadingPhotoPara>
    </div>
  );
};

export default Mess;
