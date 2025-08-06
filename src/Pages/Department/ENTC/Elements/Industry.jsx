import React from 'react'
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
import { EntcIndustry, EntcInternship } from '../../../../components/DepartData/EntcDepartmentData/EntcIndustryData/EntcIndustryData'



function Industry() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Industry Institute Interaction</h1>
      <div className='text-base font-medium'>
        <div className='shadow-box_shadow py-3 px-4 rounded-xl'>
          <h3 className='text-sub_heading text-h3 font-bold mb-3'>Industry Sponsored Labs</h3>
          <ul className='ml-4 list-disc'>
            <li>Product Innovation Lab by 3DPLM</li>
            <li>Innovation and Development Center by Robu.in</li>
            <li>Aeron Systems, Pune support for projects and internships.</li>
            <li>Linkage with Phytec, Gill Instruments, Edutech for workshops, Lab development etc.</li>
          </ul>
        </div>
        <br />

        <MultiplePdfCard items={EntcIndustry} heading='Industrial visits' HeadingColor='text-sub_heading'></MultiplePdfCard>
        <MultiplePdfCard items={EntcInternship} heading='Internships' HeadingColor='text-sub_heading'></MultiplePdfCard>

      </div>
    </div>
  )
}

export default Industry