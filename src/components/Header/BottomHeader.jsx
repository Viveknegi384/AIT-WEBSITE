import { NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from "react";
import { IoIosArrowDropupCircle } from "react-icons/io";
import { BsChevronDown } from "react-icons/bs";
import { downRight } from "../../assets/Images/Open";

export default function BottomHeader() {
  const [open, setOpen] = useState(true);
  const [dept, setDept] = useState(false);
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  function matchRoute(route) {
    return location.pathname === route;
  }

  const toggleMenu = () => setOpen(!open);
  const toggleDept = () => setDept(!dept);

  const Links = [
    {
      name: "About Us",
      link: "/about-us/directors-corner",
      start: "/about-us",
    },
    {
      name: "Academics",
      link: "/academics/principals-corner",
      start: "/academics",
    },
    {
      name: "Admissions",
      link: "/admissions/general-info",
      start: "/admissions",
    },
    {
      name: "Departments",
      link: "/#departments",
    },
    {
      name: "Students",
      link: "/students/university-toppers",
      start: "/students",
    },
    {
      name: "Research",
      link: "/research/researchmessage",
      start: "/research",
    },
  ];

  const departmentDetail = [
    {
      id: "1",
      name: "Applied Science and General Engineering",
      path: "/department/asge/hod's",
    },
    {
      id: "2",
      name: "Information Technology",
      path: "/department/it/about",
    },
    {
      id: "3",
      name: "Computer Engineering",
      path: "/department/comp/about",
    },
    {
      id: "4",
      name: "Electronics and Telecommunication",
      path: "/department/entc/about",
    },
    {
      id: "5",
      name: "Mechanical Engineering",
      path: "/department/mech/about",
    },
    {
      id: "6",
      name: "Automation and Robotics Engineering",
      path: "/department/are/about",
    },
  ];

  return (
    <div className="shadow-header_shadow bg-white">
      <div className="w-full relative m-auto]">
        <div className="w-full h-[4.5rem] flex lg:gap-x-0 justify-between items-center">
          <NavLink to={"/"} onClick={scrollToTop}>
            <div className="flex">
              <div className="flex xl:ml-[8rem] ml-4 gap-[0.75rem]">
                <img
                  src="/AIT LOGO.png"
                  className="w-16 h-12 sm:w-16 sm:h-full"
                />
              </div>
              <div className="flex flex-col w-48 sm:w-[12rem] text-base sm:text-base xl:text-[1.25rem] leading-5 xl:leading-6 text-cblue-100 font-bold">
                <p>Army Institute of</p>
                <p>Technology, Pune</p>
              </div>
            </div>
          </NavLink>

          <div
            onClick={toggleMenu}
            className="lg:hidden mr-6 hover:cursor-pointer"
          >
            {open ? (
              <FontAwesomeIcon
                icon="fa-solid fa-bars"
                style={{ color: "#0c2965", height: "25" }}
              />
            ) : (
              <div className="w-9 h-8 mb-4">
                <NavLink to={"https://awesindia.com/"}>
                  <img src="/aweslogo.png" className="transition-all"></img>
                </NavLink>
              </div>
            )}
          </div>

          <div className="lg:flex hidden gap-6 mr-[4rem] xl:mr-[6rem] text-xs xl:text-[16px] font-semibold">
            {Links.map((link, index) => {
              return link.name !== "Departments" ? (
                <div className="bottom-navbar" key={index}>
                  <NavLink
                    to={link.link}
                    onClick={scrollToTop}
                    className={({ isActive: navLinkIsActive }) =>
                      `nav-link ${
                        navLinkIsActive ||
                        location.pathname.startsWith(link.start)
                          ? "active"
                          : ""
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </div>
              ) : (
                <>
                  <div
                    key={index}
                    className={`hidden lg:flex group relative cursor-pointer items-start gap-0 ${
                      matchRoute(link.link)
                        ? "border-b-cblue-100 text-white"
                        : "text-black"
                    }`}
                  >
                    <p>{link.name}</p>
                    {/* <BsChevronDown className="text-black items-center ml-0" /> */}

                    <div className="invisible absolute left-[50%] top-[50%] z-[1000] flex w-[200px] translate-x-[-70%] translate-y-[3em] flex-col rounded-lg bg-cblue-100 p-4 text-white opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-[2em] group-hover:opacity-100 lg:w-[360px]">
                      <div className="absolute left-[50%] top-[0%] -z-10 h-6 w-6 translate-x-[200%] translate-y-[-20%] rotate-45 select-none rounded bg-cblue-100"></div>
                      {departmentDetail.map((department) => (
                        <div
                          className={`hover:bg-cblue-50 rounded-md flex-col text-[0.875rem] font-medium p-2`}
                          key={department.id}
                        >
                          <NavLink to={department.path} onClick={toggleMenu}>
                            <p
                              className={`${
                                department.id === "6" ? "ml-2" : ""
                              } flex items-center gap-2`}
                            >
                              {department.id === "6" ? (
                                <img src={downRight} className="w-4 h-4" />
                              ) : (
                                ""
                              )}
                              {department.name}
                            </p>
                          </NavLink>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>

        <ul
          className={`lg:hidden flex flex-col items-center z-20 absolute w-full text-xs bg-white ${
            open
              ? "max-h-0 overflow-hidden transition-max-height duration-500"
              : "max-h-screen transition-max-height duration-500"
          } `}
        >
          {Links.map((link, index) => {
            return link.name !== "Departments" ? (
              <NavLink
                onClick={() => {
                  toggleMenu();
                }}
                to={link.link}
                key={index}
                className={({ isActive }) =>
                  `duration-200 ${
                    isActive ? "font-bold border-b" : ""
                  } hover:font-semibold py-4`
                }
              >
                <li>{link.name}</li>
              </NavLink>
            ) : (
              <>
                <NavLink
                  onClick={toggleDept}
                  key={index}
                  className="duration-200 hover:font-semibold hover:border-b py-2 pl-2 flex justify-center items-center gap-1"
                >
                  <li>{link.name}</li>
                  <BsChevronDown
                    className={`text-black ml-2 ${
                      dept ? "rotate-180" : "rotate-0"
                    } transition-all duration-200`}
                  />
                </NavLink>

                {dept && (
                  <div className="w-4/5 pb-2 mxduration-200 ">
                    {departmentDetail.map((department) => {
                      if (department.id === "6") {
                        return (
                          <div
                            key={department.id}
                            className="ml-6 text-black flex-col items-center text-center"
                          >
                            <NavLink
                              onClick={() => {
                                toggleMenu();
                                toggleDept();
                              }}
                              to={department.path}
                              className={({ isActive }) =>
                                `duration-200 ${
                                  isActive ? "font-bold" : ""
                                } p-1`
                              }
                            >
                              <li className="text-cblue">{department.name}</li>
                            </NavLink>
                          </div>
                        );
                      }

                      return (
                        <div
                          className="text-black flex-col items-center text-center"
                          key={department.id}
                        >
                          <NavLink
                            onClick={() => {
                              toggleMenu();
                              toggleDept();
                            }}
                            to={department.path}
                            className={({ isActive }) =>
                              `duration-200 ${isActive ? "font-bold" : ""} p-1`
                            }
                          >
                            <li className="text-cblue">{department.name}</li>
                          </NavLink>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            );
          })}

          <div
            className="flex flex-col items-center mt-5 mb-10"
            onClick={toggleMenu}
          >
            <IoIosArrowDropupCircle className="h-25 text-[25px] text-[#0c2965]" />
          </div>
        </ul>
      </div>
    </div>
  );
}
