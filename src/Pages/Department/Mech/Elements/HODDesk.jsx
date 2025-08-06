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
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        HOD Desk
      </h1>
      <div className='text-base text-justify'>
        <div className='flex gap-4 flex-wrap justify-center lg:justify-normal'>
          <div className='rounded-[50%]'>
            <img src={Dr_U_V_Awasarmol} alt='' className='rounded-[50%] h-36' />
          </div>
          <div>
            <p className='text-2xl font-semibold '>Prof (Dr) UV Awasarmol</p>
            <p className='text-heading text-sm font-medium py-1'>
              Professor and Head of Dept
            </p>
            <p className='text-gray_color text-sm font-medium'>
              Contact :{" "}
              <span className='text-sub_heading text-sm font-medium'>
                77249250184 ext 2160
              </span>
            </p>
            <p className='text-gray_color text-sm font-medium py-1'>
              Email:{" "}
              <span className='text-sub_heading text-sm font-medium'>
                <button onClick={() => handleEmailClick(emailLink.key)}>
                  {emailLink.label}
                </button>
              </span>
            </p>

            <div className='flex gap-2 py-1 justify-center sm:justify-normal'>
              <a href='https://scholar.google.com/citations?user=uwvgvN4AAAAJ&hl=en'>
                <img src={googlescholar} alt='' className='h-9 w-9' />
              </a>
              <a href='https://www.researchgate.net/profile/Umesh-Awasarmol'>
                <img src={Research_gate} alt='' className='h-9 w-9' />
              </a>
            </div>
          </div>
        </div>

        <div className='my-4 font-medium'>
          <p>
            It is with great pride, we have launched our new program,
            "Automation and Robotics" at the Army Institute of Technology. This
            cutting-edge program is designed to equip our students with the
            knowledge and skills required to excel in the rapidly evolving
            fields of automation and robotics.
            <br /> <br />
            In line with our commitment to providing students with a holistic
            education, this program has focus on experiential learning,
            innovation, and industry collaboration. Our state-of-the-art
            facilities and esteemed faculty members are eager to provide a
            conducive environment to explore and learn with vigor.
            <br /> <br />
            We are poised to produce leaders in the automation and robotics
            industry, driving innovation and development. This program is a
            positive step towards achieving our goal of nurturing talented
            engineers who make a meaningful impact on human life.
            <br /> <br />
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
