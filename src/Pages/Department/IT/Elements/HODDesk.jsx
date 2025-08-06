import React from "react";

import { googlescholar, Research_gate } from "../../../../assets/Images/Open";

import { Dr_Sangeeta_Jadhav } from "../../../../assets/Images/Department_pic/ITImages/index";
import { fetchEmail } from "../../../../services/operations/emailProxyAPI";

function HODDesk() {
  const emailLink = {
    label: "Mail to IT's hod",
    key: "hodit",
  };
  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        HOD Desk
      </h1>
      <div className="text-base text-justify">
        <div className="flex gap-4 flex-wrap justify-center lg:justify-normal ">
          <div className="rounded-[50%]">
            <img
              src={Dr_Sangeeta_Jadhav}
              alt=""
              className="rounded-[50%] h-36"
            />
          </div>
          <div>
            <p className="text-2xl font-semibold ">Dr.(Mrs)Sangeeta Jadhav</p>
            <p className="text-heading text-sm font-medium py-1">
              Professor and Head of Dept
            </p>
            <p className="text-gray_color text-sm font-medium">
              Contact :{" "}
              <span className="text-sub_heading text-sm font-medium">
                724925-0184 / 2150
              </span>
            </p>
            <p className="text-gray_color text-sm font-medium py-1">
              Email:{" "}
              <span className="text-sub_heading text-sm font-medium">
                <button onClick={() => handleEmailClick(emailLink.key)}>
                  {emailLink.label}
                </button>
              </span>
            </p>

            <div className="flex gap-2 py-1 justify-center sm:justify-normal ">
              <a href="https://scholar.google.co.in/citations?hl=en&user=OeKBucEAAAAJ">
                <img src={googlescholar} alt="" className="h-9 w-9" />
              </a>
              <a href="https://www.researchgate.net/profile/Sangeeta-Jadhav-4">
                <img src={Research_gate} alt="" className="h-9 w-9" />
              </a>
            </div>
          </div>
        </div>

        <div className="my-4 font-medium">
          <p>
            Welcome to the department of Information Technology where faculty
            and staff are committed for ensuring great careers for their
            students The department was established in the year 2001 and offers
            bachelor’s degree in Information Technology with an intake of 120
            students. The department is accredited by NBA for its quality
            education.
            <br /> <br />
            The department strives to provide a conducive environment for the
            students to develop analytical and practical skills and apply them
            to real world problems through the state-of-art infrastructure, well
            equipped laboratories, classrooms with modern teaching aids.
            <br /> <br />
            Furthermore, in order to promote co-curricular activities in
            students, department has strong association with different
            professional bodies like CSI, NPTEL student chapters .It is ensured
            to conduct activities to be conducted effectively and efficiently
            for overall development of students and prepare them for dynamically
            changing technology.
            <br /> <br />
            Department takes pride in establishing Machine learning Lab with
            High performance Computing (HPC) facility and Ubiquitous Computing
            and Computer Vision Lab sponsored by AICTE where students get
            opportunity to work on challenging projects.
            <br /> <br />
            The department has well qualified professional faculty members who
            are not only contributing towards the holistic development of
            students but also work as resource person at national level.
            <br /> <br />
            Students are having enormous talents and creativity which are being
            explored by extra co-curricular activities like group discussion,
            debate, programming contests, project competition etc Students are
            encouraged to join various technical and non-technical forums, which
            in turn give them horizontal exposure to engineering concepts and
            technology.
            <br /> <br />
            We are confident that our students will emerge as assets not only
            for this Institute but also for the country at large.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
