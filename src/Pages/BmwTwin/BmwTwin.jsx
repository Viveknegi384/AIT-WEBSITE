import React from "react";

import TopPhoto from "../../components/DepartData/topphoto";

import InternalNav from "../../components/Navbar/internalNav";

import { Outlet } from "react-router-dom";

import { navItems } from "../../data/BmwTwinData/BmwTwinData";
const BmwTwin = () => {
  return (
    <>
      <TopPhoto
        title='Mechanical Engineering'
        description={`"BMW TWINPOWER TURBO IN-LINE 4-CYLINDER"`}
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

export default BmwTwin;
