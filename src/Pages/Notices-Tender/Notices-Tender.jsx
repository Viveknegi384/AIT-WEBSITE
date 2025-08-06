import React, { useState } from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import InternalNav from "../../components/Navbar/internalNav";
import { navItems, OverView } from "./Elements/data";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

export default function NoticesTenders() {
  const [activeNavItem, setActiveNavItem] = useState(navItems[0].name);

  return (
    <>
      <Header />
      <TopPhoto
        title={activeNavItem}
        description={
          "AIT offering high-quality technical education and fostering innovation and excellence in its students."
        }
      />
      <div className='max-w-[1536px] m-auto'>
        <div className='flex mx-6 mt-24 lg:gap-8 lg:mx-36'>
          <InternalNav
            navItems={navItems}
            setActiveNavItem={setActiveNavItem}
            scrollVal={450}
          />
          <div className='flex justify-center items-center'>
            <Outlet />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
