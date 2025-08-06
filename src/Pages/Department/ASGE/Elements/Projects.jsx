import React from 'react'
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
import { AsgeProjects } from '../../../../components/DepartData/AsgeDepartmentData/AsgeProjectData/AsgeProjectdata'
function Projects() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Projects</h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>Paper/ Patents Presented/ Published by Staff</p>

        <MultiplePdfCard items={AsgeProjects}></MultiplePdfCard>
      </div>
    </div>
  )
}

export default Projects