import React from "react";

import { googlescholar, Research_gate } from "../../../../assets/Images/Open";
import { fetchEmail } from "../../../../services/operations/emailProxyAPI";

import { Dr_Sunil_Ramdaspant_Dhore } from "../../../../assets/Images/Department_pic/CompImages";
function HODDesk() {

  const emailLink = {
    label: "Mail to COMP's HOD",
    key: "hodcomp", 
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
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">HOD Desk</h1>
      <div className="text-base text-justify">
        <div className="flex gap-4 flex-wrap justify-center lg:justify-normal ">
          <div className="rounded-[50%]">
            <img
              src={Dr_Sunil_Ramdaspant_Dhore}
              alt=""
              className="rounded-[50%] h-36"
            />
          </div>
          <div>
            <p className="text-2xl font-semibold ">Prof.(Dr.) S R Dhore</p>
            <p className="text-heading text-sm font-medium py-1">
              Professor and Head of Dept
            </p>
            <p className="text-gray_color text-sm font-medium">
              Contact :{" "}
              <span className="text-sub_heading text-sm font-medium">
              7249250184 ext 2150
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

            <div className="flex gap-2 py-1 justify-center sm:justify-normal">
              <a href="https://scholar.google.com/citations?user=9KNykRsAAAAJ&hl=en">
                <img src={googlescholar} alt="" className="h-9 w-9" />
              </a>
              <a href="https://www.researchgate.net/profile/Sunil-Dhore">
                <img src={Research_gate} alt="" className="h-9 w-9" />
              </a>
            </div>
          </div>
        </div>

        <div className="my-4 font-medium">
          <p>
          Welcome to the Department of computer Engineering. Computer science and engineering provides not only the benefits of a well-paying job, but also the intellectual challenges of a creative and productive profession. Department offers bachelor’s degree in Computer Engineeringn and Master degree in Data Science. The department is accredited by NBA for its quality education.
            <br /> <br />
          The excellent infrastructure and experienced faculty are dedicated to improving the teaching-learning process and delivering high-quality education. We are especially proud of our Bachelor students long and consistent placement records in various multinational software industries, Army, PSU. 
            <br /> <br />
          The department has developed the state-of-art infrastructure, well equipped laboratories, departmental library, classrooms with modern teaching aids. various technical clubs in the department, such as Open-source club, Information security data forensic club, competitive coding club and Augmented reality and Virtual reality club helps the students in building expertise in the technical domains.
            <br /> <br />
          Computer engineering department prides itself on its faculty-student interactions with the goal of creating exceptional students who will go out into the world equipped with the tools needed to be extraordinary engineers. Faculty members are readily available to students in the department for coursework, laboratory questions, and academic and project advising. The Computer Engineering department has a team atmosphere dedicated to outstanding research and education, mentoring students, and maintaining a nurturing environment.
            <br /> <br />
            We welcome students to be the part of AIT to experience a new journey towards a successful engineering career.
           
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
