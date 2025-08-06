import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { NAACNavItems } from "../../components/DepartData/navitems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/NAAC/PhotoHeader.js";
import { useEffect } from "react";

function NAAC() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <TopPhoto
        title='NAAC'
        description={"NAAC: Elevating Excellence, Inspiring Futures."}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='flex  lg:mx-36  sm:gap-8 mt-24'>
          <InternalNav navItems={NAACNavItems} scrollVal={450}></InternalNav>

          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default NAAC;
