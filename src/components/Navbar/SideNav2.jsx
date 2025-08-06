// ! This is the same side navigation component as of Nav1 But for the page those are not having the TopHeader section

//* Like "/download-forms/format-all"

import { useState } from "react";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";

export default function SideNav2({ navItems, setActiveNavItem }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo(0, 300);
  }, []);

  return (
    <div className="">
      <div className="lg:hidden fixed bottom-4 right-4">
        <button
          onClick={toggleSidebar}
          className="text-white bg-cblue-100 font-bold absolute right-4 bottom-16 border-2 border-heading px-1 py-2 rounded-xl z-500"
        >
          {isSidebarOpen ? "Menu" : "Close"}
        </button>
      </div>
      {isSidebarOpen ||
        ("lg" === "lg" && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="w-64 bg-white shadow-md fixed bottom-0 right-0 pt-2 z-50 h-[70%] overflow-y-scroll transition-transform duration-300 ease-in-out delay-300">
              <button
                className="fixed right-4 text-red-600 font-bold border-red-600 border-2 px-2 py-0 text-xl rounded-2xl "
                onClick={toggleSidebar}
              >
                X
              </button>
              <ul>
                {navItems.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      toggleSidebar();
                      scrollToTop();
                    }}
                  >
                    <NavLink
                      to={item.link}
                      className={({ isActive }) =>
                        `duration-200 ${
                          isActive ? "font-bold text-cblue-100 " : "text-black"
                        }  block py-2 px-4 `
                      }
                      activeClassName="text-cblue-100 font-bold"
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      <div className="hidden lg:block">
        <ul className="w-64 min-w-64 border rounded shadow-md">
          {navItems.map((item, index) => (
            <li
              key={index}
              onClick={() => {
                scrollToTop();
              }}
              className="border-b py-4 mx-4 hover:cursor-pointer"
            >
              <NavLink
                to={item.link}
                className={({ isActive }) =>
                  `duration-200 ${
                    isActive
                      ? "font-bold text-cblue-100 border-b"
                      : "text-black"
                  } hover:font-semibold `
                }
                activeClassName="text-cblue-100 font-bold"
                // onClick={() => setActiveNavItem(item.name)}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

SideNav2.propTypes = {
  navItems: PropTypes.array.isRequired,
};
