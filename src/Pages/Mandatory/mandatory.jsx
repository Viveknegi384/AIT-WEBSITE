import PhotoHeader from "../../components/Header/PhotoHeader";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { navItems, OverView } from "./Elements/mandatoryData";
import { Gp_IT } from "../../assets/Images/Department_pic/ITImages";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";

export default function Mandatory() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <TopPhoto
        title='Mandatory'
        description={
          "AIT offering high-quality technical education and fostering innovation and excellence in its students."
        }
      />
      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={navItems} scrollVal={450} />
          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
