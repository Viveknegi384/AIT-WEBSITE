import React, { useEffect } from "react";
import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { EntcNavItems } from "../../../components/DepartData/navitems";
import PhotoHeader from "../../../components/Header/PhotoHeader";
import { items } from "../../../components/DepartData/EntcDepartmentData/VisionMission/VissionMission";
import { EntcGroupPic } from "../../../assets/Images/Department_pic/EntcImages/index";

function ENTC() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <>
      <TopPhoto
        title='Electronics & Telecommunication'
        description={`"Currents of Creativity, Waves of Connectivity: Explore the Future with Us."`}></TopPhoto>
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='About' items={items} image={EntcGroupPic} />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={EntcNavItems}></InternalNav>
          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default ENTC;
