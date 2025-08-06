import TopPhoto from "../../components/DepartData/topphoto";
import SideNav from "../../components/Navbar/SideNav";
import { Outlet } from "react-router-dom";
import { PlacementsNavItems } from "../../components/DepartData/navitems";
import PhotoHeader from "../../components/Header/PhotoHeader";
import { items } from "../../data/Placements/PhotoHeader";

function Placements() {
  return (
    <>
      <TopPhoto
        title='Placements'
        description={`"Placements link students with employment opportunities, bridging the gap between education and industry."`}
      />

      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader
          title='Vision & Mission'
          items={items}
          image={"/aitmain.jpg"}
        />
            
      <div className='flex mx-6  mt-24 lg:gap-8 lg:mx-36'>
        <SideNav navItems={PlacementsNavItems}></SideNav>


          <div className='w-full min-h-screen'>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Placements;
