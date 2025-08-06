import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { Outlet } from "react-router-dom";
import { navItems } from "../../data/AlumniData/navItems";

function Alumni() {
  return (
    <>
      <TopPhoto
        title='Alumni'
        description={`"Connecting the past, empowering the future: Our Alumni, Our Pride."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav navItems={navItems} scrollVal={450} />

          <div className='w-full'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Alumni;
