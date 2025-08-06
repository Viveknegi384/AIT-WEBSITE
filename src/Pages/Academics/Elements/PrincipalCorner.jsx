import React from "react";

import { googlescholar, Research_gate } from "../../../assets/Images/Open";

import { Dr_B_P_Patil } from "../../../assets/Images/Department_pic/EntcImages/index";

const PrincipalCorner = () => {
  return (
    <div>
      <h1  className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Principal's Corner
      </h1>
      <div className='text-base text-justify'>
        <div className='flex gap-4 flex-wrap justify-center lg:justify-normal '>
          <div className='rounded-[50%]'>
            <img
              src={Dr_B_P_Patil}
              alt=''
              className='rounded-[50%] h-36'
            />
          </div>
          <div>
            <p className='text-2xl font-semibold '>Dr B P Patil</p>
            <p className='text-heading text-sm font-medium py-1'>
              Principal, AIT
            </p>
            <p className='text-gray_color text-sm font-medium'>
              B.E., M.E., Ph.D(Electronics Tech), DBM, MMS, FIETE, FIEI, LMISTE,
              LMISoI, Sr Member
            </p>
            <p className='text-gray_color text-sm font-medium py-1'>IEEE</p>

            <div className='flex gap-2 py-1'>
              <a href=''>
                <img
                  src={googlescholar}
                  alt=''
                  className='h-9 w-9'
                />
              </a>
              <a href=''>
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

          <h2 className=' text-cblue-50 font-semibold text-2xl mb-2'>Profile</h2>


          <p>
            Received his Bachelor of Engineering in Electronics Engineering from
            Amravati University, India in 1990 and Masters in Engineering degree
            from MNREC (NIT) Allahabad, India in 1996. He received Ph.D. in
            Electronics Technology from Guru Nanak Dev Univ., Amritsar, India in
            year 2000. Along with this he also did DBM and MMS from North
            Maharashtra University in 1993 and 1994 respectively.
            <br /> <br />
            He is having enriched teaching experience of 29 years and 5 years in
            industry. He has published 176 research papers in various
            international and national referred journals and conferences. He has
            filed 7 patents, 4 copy rights and published two books. He is
            recognized Ph.D. guide from University of Pune. Under his able
            guidance 11 students completed Ph.D. in engineering field. His area
            of Interest includes Wireless Communication, Wireless Sensor
            Network, Nonconventional energy and Signal processing.
            <br /> <br />
            He has participated in many Seminars and Conferences and delivered
            keynote address and chaired sessions. He is reviewed research
            manuscripts for refereed international journals.
            <br /> <br />
            He is holding the post of Principal at AIT since Feb 2015. Under his
            tenure AIT is reaccredited 4th time NBA and NAAC with ‘A’ Grade,
            received best professional college award from Univ of Pune in 2017.
            He was instrumental in starting PG course in Mechanical Engineering
            and increase in intake of UG Computer and E&TC.
            <br /> <br />
            He is Sr Member, IEEE, fellow of Institution of Engineers, IETE and
            life member of ISTE and Instrument Society of India.
            <br /> <br />
            He is recipient of “Sir Thomas Ward Memorial Medal” from the
            Institution of Engineering, “Education Leadership Award” by Dewang
            Mehta National Education Award and 50 most influential Principals of
            India(Education).
            <br /> <br />
            Received CMI (Chartered Management Institute) Level 5 Certificate in
            Management and Leadership from UK.
          </p>
        </div>

        <h2 className=' text-cblue-50 font-semibold text-2xl'>Message</h2>

        <div className='my-4 font-medium'>
          <p>
            AIT was established in 1994 and within a short span of 30 years
            since inception as compared to some old institutes like COEP, it has
            established itself as a prestigious engineering institution under
            Savitribai Phule Pune University (formerly University of Pune). Our
            students have consistently shown very good performance and have
            obtained excellent placements. All departments of AIT obtained
            reaccreditation from the National Board of Accreditation (NBA) for
            three years. This has been possible due to the excellent
            co-ordination and support of the staff, management, administration,
            students and their parents. AIT is also getting top ranking in NIRF,
            Outlook, Data Quest, THE WEEK and similar agencies.
            <br />
            <br />
            The excellent facilities of our college are in a continuous process
            of up gradation. Our students are curious and avail the latest
            equipment, software etc. much beyond requirements of the syllabus.
            They are also provided with avenues and the state of the art
            facilities to develop an overall personality. Many students have
            fetched laurels in Sports, Paper Presentations, Hackathons, Essay,
            Debate Competitions at National/International Levels; as well
            developed social useful software. Recently we started developing
            culture of startup in AIT it will result in the small step towards
            Atmanirbahar Bharat.
            <br />
            <br />
            I am sure our students will continue their stellar performance
            during the course and their career ahead. I am also certain that
            they will put in their best efforts towards post graduate and
            research studies and carve an envious career. I am also confident
            about their potential in accepting global challenges and reinforcing
            the AIT brand name, shortly in the World map.
            <br />
            <br />
            <p className='text-cblue-50 '>
              "You are capable of more than you know. Choose a goal that seems
              right for you and strive to be the best, however hard the path.
              Aim high. Behave honorably. Prepare to be alone at time, and to
              endure failure. Persist! The world needs all you can give."- E. O.
              Wilson
            </p>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrincipalCorner;