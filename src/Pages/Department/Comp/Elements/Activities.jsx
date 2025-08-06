import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  ExpertLecture,
  FDP,
  FdpAttendedByTaculty,
  MoocByfaculty,
  MoocbyStudent,
  Seminar,
  StudentAchievement,
} from "../../../../data/DepartmentData/CompDepartmentData/activities";
function Activities() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Activities
      </h1>

      <div className='font-medium text-base'>
        <div className='shadow-box_shadow px-4 py-3 rounded-xl mb-6'>
          <ul className='list-disc ml-4'>
            <li>
              Various activities such as workshops on Java, Open GL, .NET etc.
            </li>
            <li>Active participation of students in various activities.</li>
            <li>
              Mini projects on Android Application Development , Embedded
              System.
            </li>
          </ul>
        </div>

        <div>
          <MultiplePdfCard
            items={FDP}
            heading='FDP/STTP/Workshop Conducted by Department'
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <MultiplePdfCard
            items={ExpertLecture}
            heading='Expert Lectures Conducted by Department'
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
            Faculty Activities
          </h2>
          <MultiplePdfCard
            items={MoocByfaculty}
            heading='MOOC Courses Attended By Faculty '
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <MultiplePdfCard
            items={FdpAttendedByTaculty}
            heading='Faculty Development Programs (FDPs)/ Workshops Attended By Faculty '
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <h2 className='text-sub_heading font-bold text-h2 mb-4 '>
            Student Activity & Achivement
          </h2>

          <MultiplePdfCard
            items={MoocbyStudent}
            heading='MOOC Courses Attended By Students '
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <MultiplePdfCard
            items={StudentAchievement}
            heading='Achievements of Students'
            HeadingColor='text-gray_color'></MultiplePdfCard>

          <MultiplePdfCard
            items={Seminar}
            heading='Seminar'
            HeadingColor='text-gray_color'></MultiplePdfCard>
        </div>
      </div>
    </div>
  );
}

export default Activities;
