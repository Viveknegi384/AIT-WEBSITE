import React from "react";
import PhotoHeader from "../../components/Header/PhotoHeader";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Gp_IT } from "../../assets/Images/Department_pic/ITImages";
import { OverView, navItems, years } from "./extensionData";
import { Heading } from "../../components/Defaults";
import HeadingBulletList from "../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks";

export default function Extension() {
  return (
    <>
      <TopPhoto
        title='EXTENSION OF APPROVAL'
        description='AIT offering high-quality technical education and fostering innovation and excellence in its students.'
      />
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='Mandatory' items={OverView} image={Gp_IT} />

        <div className='flex  gap-8 mt-24 mx-auto lg:mx-36 text-justify'>
          <InternalNav navItems={navItems} />

          <div className='w-full'>
            <Heading text={"AICTE Ext of Approval Reports from 1994 to 2023"} />
            <HeadingBulletList items={years} />
          </div>
        </div>
      </div>
    </>
  );
}
