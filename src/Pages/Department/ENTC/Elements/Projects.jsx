import React from 'react'
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
import { BEProject, TEProject } from '../../../../components/DepartData/EntcDepartmentData/EntcProjectData/EntcProjectData'
function Projects() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Projects</h1>
      <MultiplePdfCard items={BEProject} heading='BE Projects' HeadingColor='text-sub_heading'></MultiplePdfCard>
      <MultiplePdfCard items={TEProject} heading='TE Projects' HeadingColor='text-sub_heading'></MultiplePdfCard>
    </div>
  )
}

export default Projects