import AnimatedNavLink from "./AnimatedNavLink";
import { useEffect } from "react";

export default function TopHeader() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navbarLinks = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "Placements", path: "/placements/details" },
    { id: 3, name: "Admin", path: "/admin/administration" },
    { id: 4, name: "Alumni", path: "/alumni/about" },
    { id: 5, name: "Clubs", path: "/clubs" },
  ];

  return (
    <div className="bg-cblue-100">
      <div className="w-full h-10 flex sm:justify-end justify-center m-auto transition-all duration-200 text-xs xl:text-[0.875rem] font-semibold">
        <div className="flex items-center justify-between sm:mr-[4rem] xl:mr-[8rem]">
          <nav>
            <ul className="flex gap-x-6 text-richblack-25">
              {navbarLinks.map((link) => (
                <li
                  key={link.id}
                  className="top-navbar"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <AnimatedNavLink link={link} className="textColor" />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
