import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { encodeEmail, decodeEmail } from "../../utils/emailUtils";
import { amber } from "@mui/material/colors";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

function Footer() {
  const currentDate = new Date();
  const formattedDate = currentDate
    .toISOString()
    .replace(/T/, " ")
    .replace(/\..+/, "");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const link = { label: "contact via email", key: "ait" };

  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-cblue-50 mt-8">
      <div className="py-10 sm:px-36 px-4 text-white flex justify-between flex-col lg:flex-row gap-4 max-w-[1536px] m-auto">
        <div className="lg:w-1/4 min-w-fit">
          <Link to={"/"} className="flex gap-1" onClick={scrollToTop}>
            <img src="/aitlogoo.png" className="w-14"></img>
            <div className="w-36 text-h4 leading-6 font-semibold">
              Army Institute of Technology, Pune
            </div>
          </Link>
          <p className="text-base mt-4 mb-2">Get in Touch</p>
          <div className="flex gap-2 mb-2">
            <FontAwesomeIcon
              icon="fa-solid fa-map-location"
              size="lg"
              style={{ color: "#fff" }}
            />
            <p className="text-sm">Dighi Hills, Pune-411015</p>
          </div>
          <div className="flex gap-2 mb-2">
            <FontAwesomeIcon
              icon="fa-solid fa-phone"
              size="lg"
              style={{ color: "#fff" }}
            />
            <p className="text-sm">72492-50184 | 72492-50185</p>
          </div>
          <div className="flex gap-2 mb-2">
            <FontAwesomeIcon
              icon="fa-solid fa-envelope"
              size="lg"
              style={{ color: "#fff" }}
            />
            <p className="text-sm">
              <button onClick={() => handleEmailClick(link.key)}>
                {link.label}
              </button>
            </p>
          </div>
        </div>

        <div className="flex gap-8 sm:flex-row flex-col lg:w-[40%] justify-between min-w-fit">
          <div className="flex flex-col gap-2">
            <p className="text-base mt-2 mb-2 font-semibold">Departments</p>
            <NavLink
              to={"/department/asge/hod's"}
              className="text-sm"
              onClick={scrollToTop}
            >
              ASGE
            </NavLink>
            <NavLink
              to={"/department/it/about"}
              className="text-sm"
              onClick={scrollToTop}
            >
              I.T
            </NavLink>
            <NavLink
              to={"/department/entc/about"}
              className="text-sm"
              onClick={scrollToTop}
            >
              ENTC
            </NavLink>
            <NavLink
              to={"/department/mech/about"}
              className="text-sm"
              onClick={scrollToTop}
            >
              MECH
            </NavLink>
            <NavLink
              to={"/department/comp/about"}
              className="text-sm"
              onClick={scrollToTop}
            >
              COMP
            </NavLink>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-base mt-2 mb-2 font-semibold">Useful Links</p>
            <NavLink to={"http://www.unipune.ac.in/"} className="text-sm">
              SPPU
            </NavLink>
            <NavLink to={"https://www.aicte-india.org/"} className="text-sm">
              AICTE
            </NavLink>
            <NavLink to={"https://www.vlab.co.in/"} className="text-sm">
              Virtual Labs
            </NavLink>
            <NavLink
              to={"https://www.youth4work.com/onlinetalenttest"}
              className="text-sm"
            >
              Skills Test
            </NavLink>
            {/* <NavLink to={"/department/comp"} className="text-sm">
              S.D.C
            </NavLink> */}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-base mt-2 mb-2 font-semibold">Quick Links</p>
            <NavLink
              to={"https://erp.aitpune.edu.in:8006/"}
              className="text-sm"
            >
              ERP
            </NavLink>
            <NavLink to={"https://moodle.aitpune.edu.in/"} className="text-sm">
              E-LMS
            </NavLink>
            <NavLink to={"https://mail.office365.com/"} className="text-sm">
              E-Mail
            </NavLink>
            <NavLink
              to={"/students/e-magazine/annual"}
              className="text-sm"
              onClick={scrollToTop}
            >
              E-Magazine
            </NavLink>
            <NavLink
              to={"/elibrary/e-library"}
              className="text-sm"
              onClick={scrollToTop}
            >
              E-Library
            </NavLink>
            <NavLink
              to={"/IIC/iic-about"}
              className="text-sm"
              onClick={scrollToTop}
            >
              I.I.C
            </NavLink>
          </div>
        </div>

        <div className="w-1/4 flex flex-col lg:items-center">
          <p className="text-base mt-2 mb-4 font-semibold">Follow Us</p>
          <div className="flex gap-5">
            <NavLink
              to={"https://www.facebook.com/aitpune"}
              onClick={scrollToTop}
            >
              <FontAwesomeIcon
                icon="fa-brands fa-facebook"
                size="lg"
                style={{ color: "#fff" }}
              />
            </NavLink>
            <NavLink to={"https://twitter.com/ait_pune"} onClick={scrollToTop}>
              <FontAwesomeIcon
                icon="fa-brands fa-x-twitter"
                size="lg"
                style={{ color: "#fff" }}
              />
            </NavLink>
            <NavLink
              to={
                "https://www.linkedin.com/school/army-institute-of-technology-ait-pune/"
              }
              onClick={scrollToTop}
            >
              <FontAwesomeIcon
                icon="fa-brands fa-linkedin"
                size="lg"
                style={{ color: "#fff" }}
              />
            </NavLink>
            <NavLink
              to={"https://www.youtube.com/channel/UCACMNGR9zp7oxcYCe-Ys_yw"}
              onClick={scrollToTop}
            >
              <FontAwesomeIcon
                icon="fa-brands fa-youtube"
                size="lg"
                style={{ color: "#fff" }}
              />
            </NavLink>
            <NavLink
              to={"https://www.instagram.com/aitpune_official/?hl=en"}
              onClick={scrollToTop}
            >
              <FontAwesomeIcon
                icon="fa-brands fa-instagram"
                size="lg"
                style={{ color: "#fff" }}
              />
            </NavLink>
          </div>

          <p className="text-base mt-4 mb-4 font-semibold">AWES</p>
          <NavLink to={"https://awesindia.com/"} onClick={scrollToTop}>
            <img src="/aweslogo.png" className="w-24"></img>
          </NavLink>
        </div>
      </div>

      <p className="text-sm bg-cblue text-white text-center p-3">
        Copyright ©2024 All Rights Reserved | Army Institute of Technology, Pune
        || Site Updated On : {formattedDate}
      </p>
    </div>
  );
}

export default Footer;
