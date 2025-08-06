import React from "react";
import InternalNav from "../../components/Navbar/internalNav";
import { navItems, Overview } from "./Sections/adminData";
import PhotoHeader from "../../components/Header/PhotoHeader";
import TopPhoto from "../../components/DepartData/topphoto";
import { Gp_IT } from "../../assets/Images/Department_pic/ITImages";
import { Outlet, Route, Routes } from "react-router-dom";

function Administration() {
  return (
    <div>
      <TopPhoto
        title='Administration'
        description={`"Where dreams meet determination, and aspirations find direction – welcome to the heartbeat of our campus, the Administration Block."`}
      />
      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6 mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={navItems} scrollVal={450}></InternalNav>

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Administration;
