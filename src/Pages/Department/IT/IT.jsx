import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { ItNavItems } from "../../../components/DepartData/navitems";
import PhotoHeader from "../../../components/Header/PhotoHeader";
import { items } from "../../../data/DepartmentData/ITDepartmentData/VisionMission";
import { Gp_IT } from "../../../assets/Images/Department_pic/ITImages";
import { useEffect } from "react";

function IT() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <TopPhoto
        title='Information Technology'
        description={`"Empowering Campus Innovation Through Technology."`}
      />
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader title='About' items={items} image={Gp_IT} />

        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={ItNavItems} />

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default IT;
