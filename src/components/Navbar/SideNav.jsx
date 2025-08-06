import { useState } from "react";
import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";
import { uparrow, downarrow } from "../../assets/Images/Open";

const SideNav = ({ navItems }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleItem = (index) => {
    if (index === openIndex) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 900, behavior: "smooth" });
  };

  return (
    <div className="">
      <div className="lg:hidden fixed bottom-4 right-4">
        <button
          onClick={toggleSidebar}
          className="text-white bg-cblue-100 font-bold absolute right-4 bottom-16 border-2 border-heading px-1 py-2 rounded-xl"
        >
          {isSidebarOpen ? "Menu" : "Close"}
        </button>
      </div>
      {isSidebarOpen ||
        ("lg" === "lg" && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="w-64 bg-white shadow-md fixed bottom-0 right-0 pt-2 z-50 h-[70%] overflow-y-scroll transition-transform duration-300 ease-in-out delay-300">
              <button
                className="fixed right-4 text-red-600 font-bold border-red-500 border-2 px-2 py-0 text-xl rounded-xl "
                onClick={toggleSidebar}
              >
                X
              </button>
              <ul className="w-64 min-w-64 border rounded shadow-md">
                {navItems.map((item, index) => (
                  <>
                    <NavLink
                      to={item.title.Link}
                      key={index}
                      className={({ isActive }) =>
                        `duration-200 ${
                          isActive
                            ? "font-bold text-cblue-100 border-b"
                            : "text-black"
                        } hover:font-semibold `
                      }
                    >
                      <li
                        key={index}
                        className="border-b py-3 mx-4 hover:cursor-pointer"
                        onClick={() => {
                          toggleItem(index);
                          scrollToTop();
                        }}
                      >
                        {item.title.Name}
                      </li>
                    </NavLink>

                    {item.subItems.length > 0 && (
                      <ul
                        className={
                          openIndex === index
                            ? "max-h-screen transition-all duration-300"
                            : "max-h-0 overflow-hidden transition-all duration-300"
                        }
                      >
                        {item.subItems.map((subItem, subIndex) => (
                          <NavLink
                            to={subItem.Link}
                            key={subIndex}
                            className={({ isActive }) =>
                              `duration-200 ${
                                isActive
                                  ? "font-bold text-cblue-50 border-b"
                                  : "text-black"
                              } hover:font-semibold `
                            }
                          >
                            <li
                              key={subIndex}
                              className="border-b  py-2  mr-4 ml-8 hover:cursor-pointer text-sm"
                              onClick={() => scrollToTop()}
                            >
                              {subItem.Name}
                            </li>
                          </NavLink>
                        ))}
                      </ul>
                    )}
                  </>
                ))}
              </ul>
            </div>
          </div>
        ))}

      <div className="hidden lg:block">
        <ul className="w-64 min-w-64 border rounded shadow-md">
          {navItems.map((item, index) => (
            <>
              <NavLink
                to={item.title.Link}
                key={index}
                className={({ isActive }) =>
                  `duration-200 ${
                    isActive
                      ? "font-bold text-cblue-100 border-b"
                      : "text-black"
                  } hover:font-semibold `
                }
              >
                <li
                  key={index}
                  className="border-b py-4 mx-4 hover:cursor-pointer flex justify-between"
                  onClick={() => {
                    toggleItem(index);
                    scrollToTop();
                  }}
                >
                  {item.title.Name}

                  {item.subItems.length > 0 && (
                    <img
                      src={openIndex === index ? uparrow : downarrow}
                      className=" h-5 "
                      alt="arrow"
                    />
                  )}
                </li>
              </NavLink>

              {item.subItems.length > 0 && (
                <ul
                  className={
                    openIndex === index
                      ? "max-h-screen transition-all duration-100"
                      : "max-h-0 overflow-hidden transition-all duration-100"
                  }
                >
                  {item.subItems.map((subItem, subIndex) => (
                    <NavLink
                      to={subItem.Link}
                      key={subIndex}
                      className={({ isActive }) =>
                        `duration-200 ${
                          isActive
                            ? "font-bold text-cblue-50 border-b"
                            : "text-black"
                        } hover:font-semibold `
                      }
                    >
                      <li
                        key={subIndex}
                        className="border-b  py-2  mr-4 ml-8 hover:cursor-pointer text-sm"
                        onClick={() => scrollToTop()}
                      >
                        {subItem.Name}
                      </li>
                    </NavLink>
                  ))}
                </ul>
              )}
            </>
          ))}
        </ul>
      </div>
    </div>
  );
};
SideNav.propTypes = {
  navItems: PropTypes.array.isRequired,
};

export default SideNav;
