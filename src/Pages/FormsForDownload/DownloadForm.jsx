import React from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";

import { Form } from "../../data/FormsForDownload/NavItems";
import SideNav2 from "../../components/Navbar/SideNav2";

const Academics = () => {
  return (
    <>
      <TopPhoto
        title='Forms For Downloading'
        description={`"Essential Forms: Download and Access Important Documents"`}
      />
      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          {/* <InternalNav navItems={Form}></InternalNav> */}
          <SideNav2 navItems={Form}></SideNav2>

          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default Academics;
