import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { AcademicsNavItems } from "../../data/AcademicsData/navItems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/DepartmentData/ITDepartmentData/VisionMission";

const Academics = () => {
  return (
    <div>
      <TopPhoto
        title="Academics"
        description={`"Unlock your academic potential, one lesson at a time!"`}
      />
      <div className="max-w-[1536px] m-auto">
        <PhotoHeader
          title="Vision & Mission"
          items={items}
          image="/aitmain.jpg"
        />

        <div className="flex mx-6  mt-24 lg:gap-8 lg:mx-36">
          <InternalNav navItems={AcademicsNavItems}></InternalNav>

          <div className="w-full min-h-screen">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academics;
