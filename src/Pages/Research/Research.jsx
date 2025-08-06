import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import PhotoHeader from "../../components/Header/PhotoHeader";
import InternalNav from "../../components/Navbar/internalNav";
import { items } from "../../data/ResearchData/VisionMission";
import { Gp_IT } from "../../assets/Images/Department_pic/ITImages";
import { ResearchNavItems } from "../../components/DepartData/navitems";
import { Outlet } from "react-router-dom";
function Research() {
  return (
    <div>
      <TopPhoto
        title='Research'
        description={`"Research fuels discovery, driving progress and innovation across all fields through systematic inquiry and exploration."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader
          title='Vision & Mission'
          items={items}
          image='/aitmain.jpg'
        />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={ResearchNavItems}></InternalNav>

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Research;
