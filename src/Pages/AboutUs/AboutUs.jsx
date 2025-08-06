import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import { jd_desk } from "../../assets/Images/AboutUsImages/index";
import { Outlet } from "react-router-dom";
import { navItems } from "../../data/AboutAIT/navItems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/AboutAIT/AboutVisionMission";
import SideNav from "../../components/Navbar/SideNav";

function AboutUs() {
  return (
    <>
      <TopPhoto
        title='About Us'
        description={`"AIT offering high-quality technical education and fostering innovation and excellence in its students."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='Vision & Mission' items={items} image={jd_desk} />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <SideNav navItems={navItems}></SideNav>

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutUs;
