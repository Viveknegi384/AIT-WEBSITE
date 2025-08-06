import React from "react";
import {
  activities,
  fdp,
  GuestLecture,
  FacultyActivities,
  StudentActivities,
  ValueAddedCourses,
} from "../../../../data/DepartmentData/ITDepartmentData/activities";

import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import SinglePdfCard from "../../../../components/Cards/SinglePdfCard";
function Activities() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Activities
      </h1>

      <div>
        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Department Activities
        </h2>
        <MultiplePdfCard
          items={activities}
          heading='AICTE sponsored National Conference on Communication, Computational Intelligence and Learning-2021 (NCCCIL 21)'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Workshops/ Guest Lectures/ FDP/ Seminars Organised by Department
        </h2>
        <SinglePdfCard items={fdp}></SinglePdfCard>

        <MultiplePdfCard
          items={GuestLecture}
          heading='Guest Lectures/ Seminars/ Workshops Organised'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Faculty Activities
        </h2>
        <MultiplePdfCard
          items={FacultyActivities}
          heading='Seminar/Workshop/STTP/FDP /Winter School Attended By Faculty'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
          Student Activities & Achivement
        </h2>
        <MultiplePdfCard
          items={StudentActivities}
          heading='Student Achievements Awards/ Prizes in Inter-Institutional Events'
          HeadingColor='text-gray_color'></MultiplePdfCard>
      </div>
      <MultiplePdfCard
        items={ValueAddedCourses}
        heading='Value Added Courses'
        HeadingColor='text-gray_color'></MultiplePdfCard>
    </div>
  );
}

export default Activities;
