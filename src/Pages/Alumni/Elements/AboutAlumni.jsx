import React from "react";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import HeadingPhotoPara from "../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { about } from "../../../data/AlumniData/AboutAlumniData";
import { AlumniImage } from "../../../assets/Images/AboutUsImages/index";

const AboutAlumni = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        About Alumni
      </h1>

      <HeadingPhotoPara items={[""]} img={AlumniImage}></HeadingPhotoPara>
      <HeadingPara items={about}></HeadingPara>
    </div>
  );
};

export default AboutAlumni;
