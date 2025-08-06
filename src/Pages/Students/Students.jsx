import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import { DirectorAIT } from "../../assets/Images/AboutUsImages/index";
import { Outlet } from "react-router-dom";
import { navItems } from "../../data/StudentData/navItems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/StudentData/AboutUSData";
import SideNav from "../../components/Navbar/SideNav";
import InternalNav from "../../components/Navbar/internalNav";

function Students() {
  return (
    <div>
      <TopPhoto
        title='Students'
        description={`""Engaging in systematic inquiry and exploration fuels student discovery, driving academic progress and fostering innovation across all fields."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader
          title='Vision & Mission'
          items={items}
          image='/aitmain.jpg'
        />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <SideNav navItems={navItems}></SideNav>

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Students;
