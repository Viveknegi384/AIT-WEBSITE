import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  BEProjects,
  MiniProjects,
  MiniProjectsSE,
} from "../../../../data/DepartmentData/ITDepartmentData/project";
function Projects() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Projects
      </h1>
      <div>
        <p className='text-h3 text-gray_color font-medium'>
          Projects of IT Department Students.
        </p>

        <h2 className='text-sub_heading font-bold text-h2 my-4 '>
          Discover more Projects
        </h2>
        <MultiplePdfCard
          items={BEProjects}
          heading='B.E Projects'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={MiniProjects}
          heading='Mini Projects (TE IT)'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={MiniProjectsSE}
          heading='Mini Projects (SE IT)'
          HeadingColor='text-gray_color'></MultiplePdfCard>
      </div>
    </div>
  );
}

export default Projects;
