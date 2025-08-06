import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import {
  NAACNavItems,
  NBANavItems,
} from "../../components/DepartData/navitems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { itemsNba } from "../../data/NAAC/PhotoHeader.js";
import { useEffect } from "react";

function NBA() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <TopPhoto
        title='NBA'
        description={"NBA: Driving Innovation, Shaping Tomorrow."}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='lg:mx-36 flex sm:gap-10 px-4 mt-24'>
          <InternalNav navItems={NBANavItems} scrollVal={450}></InternalNav>

          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default NBA;
