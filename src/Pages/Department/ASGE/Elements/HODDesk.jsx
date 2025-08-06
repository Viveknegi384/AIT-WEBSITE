import React from "react";

import { Dr_Ganesh_Mundhe } from "../../../../assets/Images/Department_pic/AsgeImages/index";
import { fetchEmail } from "../../../../services/operations/emailProxyAPI";
function HODDesk() {
  const emailLink = {
    label: "Mail to ASGE's HOD",
    key: "hodasge",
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
            <img src={Dr_Ganesh_Mundhe} alt="" className="rounded-[50%] h-36" />
          </div>
          <div className="py-5">
            <p className="text-2xl font-semibold ">Dr. Ganesh Mundhe</p>
            <p className="text-heading text-sm font-medium py-1">
              Associate Professor and Head of Dept.
            </p>
            <p className="text-gray_color text-sm font-medium py-1">
              Email:{" "}
              <span className="text-sub_heading text-sm font-medium">
                <button onClick={() => handleEmailClick(emailLink.key)}>
                  {emailLink.label}
                </button>
              </span>
            </p>
          </div>
        </div>

        <div className="my-4 font-medium">
          <p>
            Department of Applied Science and General Engineering. (ASGE) is
            comprised of applied science faculties, i.e., Engineering
            Mathematics, Engineering Physics, Engineering Chemistry and basic
            engineering faculties namely, Civil Engineering and Electrical
            Engineering. The first year syllabus of all engineering branches
            being common our department is entrusted with the responsibility of
            centrally coordinating the studies and activities of all the first
            year engineering (FE) students.
          </p>
          <br />
          <h3 className="text-sub_heading text-h3 font-bold mb-2">
            Faculty Details
          </h3>
          <p>
            All faculty members of our department hold post-graduate degrees in
            their respective fields and four faculty members hold PhD degrees.
            In addition, two faculty members are pursuing their doctoral
            studies. Our faculty members are actively involved in Research and
            development activities and the department has obtained research
            grants from Department of Scientific and Industrial Research (DSIR)
            and Board for College and University Development (BCUD). Faculty
            members have published a large number of research papers in National
            and International journals. Staff members attend seminars and
            workshops to keep abreast of latest developments in the field. They
            also attend syllabus implementation and syllabus revision workshops
            and actively participate in University activities.
          </p>

          <br />
          <h3 className="text-sub_heading text-h3 font-bold mb-2">
            Teaching Learning
          </h3>
          <p>
            Our department has well designed and fully equipped laboratories for
            Civil engineering, Engineering Mechanics, Electrical engineering,
            Engineering Physics and Engineering Chemistry. Our classrooms are
            equipped with PCs and projection facilities and classes are made
            interactive with the use of power point presentations, videos and
            demos, Students access learning material, PPT's and videos on
            Moodle- E-learning software. Mock online examinations are also
            conducted on Moodle. An orientation and induction program is
            organized in every session for each batch of fresh students.
          </p>

          <br />
          <h3 className="text-sub_heading text-h3 font-bold mb-2">
            Beyond Syllabus
          </h3>
          <p>
            Students work on study based mini-projects, give seminars and submit
            the project reports on latest developments and interdisciplinary
            topics. Soft skill classes by professionals are conducted for
            students who are found to be weak in English. Guest lectures are
            regularly arranged by experts from academics and Industry. Our
            alumni also like to come back to their Alma mater and interact with
            their juniors. Inspite of being freshers our students actively
            participate and do well in inter- and intra- collegiate technical,
            cultural and sports events.
          </p>

          <br />
          <h3 className="text-sub_heading text-h3 font-bold mb-2">Results</h3>
          <p>
            Results of our first year students are one of the best amongst all
            private engineering colleges in Pune with pass percentage being in
            the range of 98-99%. In addition, a large number of students score
            first class and distinction. In 2022-23 the percentage of students
            scoring distinction was 53% and 16% students scored first class.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HODDesk;
