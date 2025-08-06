import React from "react";

import { googlescholar, Research_gate } from "../../../../assets/Images/Open";
import { Dr_Gajanan_Rangarao_Patil } from "../../../../assets/Images/Department_pic/EntcImages/index";
import { fetchEmail } from "../../../../services/operations/emailProxyAPI";

function HODDesk() {


  const emailLink = {
    label: "Mail to ENTC's HOD",
    key: "hodetc", 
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
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>HOD Desk</h1>
      <div className='text-base text-justify'>
        <div className='flex gap-4 flex-wrap justify-center lg:justify-normal'>
          <div className='rounded-[50%] relative'>
            <img
              src={Dr_Gajanan_Rangarao_Patil}
              alt=''
              className='rounded-[50%] h-36  '
            />
          </div>
          <div>
            <p className='text-2xl font-semibold '>Dr. G R Patil</p>
            <p className='text-heading text-sm font-medium py-1'>
              Professor and Head of Dept
            </p>
            <p className='text-gray_color text-sm font-medium'>
              Contact :{" "}
              <span className='text-sub_heading text-sm font-medium'>
                7249250184, Extn: 2130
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
              <a href='https://scholar.google.co.in/citations?hl=en&user=Hpis6bsAAAAJ'>
                <img
                  src={googlescholar}
                  alt=''
                  className='h-9 w-9'
                />
              </a>
              <a href='https://www.researchgate.net/profile/Gajanan-Patil-7'>
                <img
                  src={Research_gate}
                  alt=''
                  className='h-9 w-9'
                />
              </a>
            </div>
          </div>
        </div>

        <div className='my-4 font-medium'>
          <p>
            The Department of Electronics & Telecommunication Engineering in AIT
            strives hard to provide a very good learning experience to its
            students. The strength of the department has been and continues to
            be excellence in teaching and we are slowly progressing in research
            and development activities as well. The department has developed the
            state-of-art infrastructure, well equipped laboratories,
            departmental library, classrooms with modern teaching aids. These
            facilities create conducive environment for teaching-learning
            process, and act as catalyst for quality technical education.
            <br /> <br />
            The faculty of the department is well qualified, and motivated with
            a strong commitment to teaching and research. The faculty
            continuously upgrades themselves to keep pace with rapidly changing
            technology.
            <br /> <br />
            The good efforts our faculty and students are always reflected in
            the university results. The department is able to have university
            rank holders almost every year.
            <br /> <br />
            We provide our students with several value added courses to augment
            various panorama of their career. Students are also encouraged to
            undergo supervised practical training in different industries so as
            to get hands-on experience and become employable technocrats. Our
            department endeavors to provide best professional opportunities to
            our students and look forward to their bright future. We, as a team
            resolve to take the department to heights of success and glory and
            prepare for the forthcoming challenges. Thus, we are confident that
            our students will emerge as assets not only to this institution and
            to the organization they belong, but also to the country at large.
            <br /> <br />
            Our alumni occupy high positions in industry and army, in India and
            abroad. Their accomplishments have been outstanding and reflect on
            the quality training imparted at the undergraduate level. The
            excellent performance of our alumni has enabled the department to
            maintain its strong reputation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
