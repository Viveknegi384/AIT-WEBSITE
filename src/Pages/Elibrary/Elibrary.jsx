import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import PhotoHeader from "../../components/Header/PhotoHeader";
import InternalNav from "../../components/Navbar/internalNav";
import { items } from "../../data/ElibraryData/VisionMission";
import { ElibraryNavItems } from "../../data/ElibraryData/Navitems";
import { Outlet } from "react-router-dom";
import { Aryabatta } from "../../assets/Images/AboutUsImages/index";
function Elibrary() {
  return (
    <>
      <TopPhoto
        title='E-LIBRARY'
        description={`"Explore the world within walls, where every book is a doorway to infinite possibilities – Welcome to our Library Haven!"`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav
            navItems={ElibraryNavItems}
            scrollVal={450}></InternalNav>

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Elibrary;
