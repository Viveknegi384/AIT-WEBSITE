import { CompNavItems } from "../../../components/DepartData/navitems";
import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import PhotoHeader from "../../../components/Header/PhotoHeader";
import { items } from "../../../data/DepartmentData/CompDepartmentData/VisionMission";
import { CompGroupPhoto } from "../../../assets/Images/Department_pic/CompImages";
import { useEffect } from "react";
function COMP() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <TopPhoto
        title='Computer Engineering'
        description={`"Empowering Campus Innovation Through Technology."`}></TopPhoto>
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='About' items={items} image={CompGroupPhoto} />
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={CompNavItems}></InternalNav>
          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default COMP;
