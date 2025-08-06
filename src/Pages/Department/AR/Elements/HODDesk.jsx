import React from "react";

import { googlescholar, Research_gate } from "../../../../assets/Images/Open";
import { fetchEmail } from "../../../../services/operations/emailProxyAPI";

import { Dr_U_V_Awasarmol } from "../../../../assets/Images/Department_pic/MechImages/index";
function HODDesk() {

  const emailLink = {
    label: "Mail to Mech's HOD", 
    key: "hodmech",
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
        <div className="flex gap-4 flex-wrap justify-center lg:justify-normal">
          <div className="rounded-[50%]">
            <img
              src={Dr_U_V_Awasarmol}
              alt=""
              className="rounded-[50%] h-36"
            />
          </div>
          <div>
            <p className="text-2xl font-semibold ">Prof (Dr) UV Awasarmol</p>
            <p className="text-heading text-sm font-medium py-1">
              Professor and Head of Dept
            </p>
            <p className="text-gray_color text-sm font-medium">
              Contact :{" "}
              <span className="text-sub_heading text-sm font-medium">
              77249250184 ext 2160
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
              <a href="https://scholar.google.com/citations?user=uwvgvN4AAAAJ&hl=en">
                <img src={googlescholar} alt="" className="h-9 w-9" />
              </a>
              <a href="https://www.researchgate.net/profile/Umesh-Awasarmol">
                <img src={Research_gate} alt="" className="h-9 w-9" />
              </a>
            </div>
          </div>
        </div>

        <div className="my-4 font-medium">
          <p>
          `Career Building Through Core Engineering`
            <br /> <br />
            In the Department of Mechanical Engineering, the vibrant team of teaching and non teaching staff members work together to make our students ready and able to face and win the challenges of the dynamic advancements of technologies. Through twelve well equipped laboratories, the effective blend of experienced as well as young faculty strives to produce globally sustainable engineers to meet the challenges of modern day engineering.
            <br /> <br />
            The Department of Mechanical Engineering offers Savitribai Phule Pune University affiliated (four year, NBA accredited) Undergraduate degree course. The Department has an intake of 60 students at the undergraduate level (started in 1994).
            <br /> <br />
            We impart quality engineering education through sound theoretical knowledge, hands-on laboratory as well as computational skills and exposure to technological advances of the outside world. We are equipped with state of the art software and laboratories. This is well reflected in the success of our students as well as alumni in the fields of technology, management and entrepreneurship.
            <br /> <br />
            The teamwork of students, alumni, support staff and faculty will continue to be instrumental in the successful career building of our students.
            <br /> <br />
            
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
