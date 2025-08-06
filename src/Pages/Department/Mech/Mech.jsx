import React, { useEffect } from "react";
import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { MechNavItems } from "../../../components/DepartData/navitems";
import PhotoHeader from "../../../components/Header/PhotoHeader";
import { MechGroupPic } from "../../../assets/Images/Department_pic/MechImages/index";
import { items } from "../../../components/DepartData/MechDepartmentData/VisionMission/VissionMission";
function Mech() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <TopPhoto
        title='Mechanical Engineering'
        description={`"From Blueprint to Reality: Mechanical Marvels at AIT."`}></TopPhoto>
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='About' items={items} image={MechGroupPic} />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={MechNavItems}></InternalNav>
          <div className='w-full text-justify'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Mech;
