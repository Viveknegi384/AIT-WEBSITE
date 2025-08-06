import React from 'react'
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard'
import { obe } from '../../../data/AcademicsData/ObeData' 
const OBE = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Outcome-Based Education (OBE)</h1>

      <MultiplePdfCard items={obe}  HeadingColor='text-sub_heading'
       />
    </div>
  )
}

export default OBE