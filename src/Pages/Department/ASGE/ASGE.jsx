import React from "react";
import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { AsgeNavItems } from "../../../components/DepartData/navitems";
import PhotoHeader from "../../../components/Header/PhotoHeader";
import { AsgeGroupPic } from "../../../assets/Images/Department_pic/AsgeImages/index";
import { items } from "../../../components/DepartData/AsgeDepartmentData/VisionMission/VisionMission";
import { useEffect } from "react";

function ASGE() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div>
      <TopPhoto
        title='Applied Science & General Engineering'
        description={`"Where theory meets application, our department sparks innovation for a brighter future."`}></TopPhoto>
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='About' items={items} image={AsgeGroupPic} />
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={AsgeNavItems}></InternalNav>
          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ASGE;
