import React from 'react'
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
import { industry } from '../../../../components/DepartData/AsgeDepartmentData/AsgeIndustryData/AsgeIndustryData'


function Industry() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Industry Institute Interaction</h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>Industry Personal and Alumni interact with students time to time.</p>
        <MultiplePdfCard items={industry} heading='Industrial Visit' HeadingColor='text-sub_heading'></MultiplePdfCard>
      
      </div>
    </div>
  )
}

export default Industry