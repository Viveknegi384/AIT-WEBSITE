import React from "react";

import { Outlet } from "react-router-dom";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";

import { navItems } from "../../data/CutSectionData/CutSectionData";

const CutSection = () => {
  return (
    <>
      <TopPhoto
        title='Mechanical Engineering'
        description={`"CUT-SECTION MODEL OF A PASSENGER CAR"`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-36 gap-8 mt-24'>
          <InternalNav navItems={navItems}></InternalNav>
          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default CutSection;
