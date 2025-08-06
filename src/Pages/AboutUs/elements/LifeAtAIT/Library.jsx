import React from "react";
import HeadingPhotoPara from "../../../../components/HeadingPhotoPara/HeadingPhotoPara";
import { AboutLibrary } from "../../../../data/AboutAIT/LibraryData";
import { LibraryImage } from "../../../../assets/Images/AboutUsImages/index";
import Norbot from "../../../../components/Button/Norbot";
const Library = () => {
  return (
    <div>
      <HeadingPhotoPara
        items={AboutLibrary}
        heading='Library'
        img={LibraryImage}></HeadingPhotoPara>
      <br />
      <Norbot title='Learn More' link='/elibrary/e-library'></Norbot>
    </div>
  );
};

export default Library;
