import React from "react";
import MultiplePdfCard from "../../../../components/Cards/MultiplePdfCard";
import {
  BEprojects,
  MiniProjects,
} from "../../../../data/DepartmentData/CompDepartmentData/project";

function Projects() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Projects
      </h1>

      <div className='font-medium'>
        <p className='text-gray_color text-h3 '>
          Projects Of Computer Department Students
        </p>

        <h2 className='text-sub_heading font-bold text-h2 my-4 '>
          Discover more Projects
        </h2>

        <MultiplePdfCard
          items={BEprojects}
          heading='B.E Projects'
          HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard
          items={MiniProjects}
          heading='Mini Projects'
          HeadingColor='text-gray_color'></MultiplePdfCard>
      </div>
    </div>
  );
}

export default Projects;
