import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/IICData/VisionMission";
import { Gp_IT } from "../../assets/Images/Department_pic/ITImages";
import { IICNavItems } from "../../data/IICData/NavItems";

const Academics = () => {
  return (
    <div>
      <TopPhoto
        title='IIC'
        description={`"Fostering creativity, igniting innovation, shaping the future."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={IICNavItems}></InternalNav>

          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academics;
