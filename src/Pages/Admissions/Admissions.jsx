import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { AdmissionsNavItems } from "../../components/DepartData/navitems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/Admissions/PhotoHeader";

function Admissions() {
  return (
    <>
      <TopPhoto
        title='Admissions'
        description={`"Engineering is about turning ideas into reality through innovation and practical problem-solving, shaping the future one design at a time."`}
      />
      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav
            navItems={AdmissionsNavItems}
            scrollVal={450}></InternalNav>

          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Admissions;
