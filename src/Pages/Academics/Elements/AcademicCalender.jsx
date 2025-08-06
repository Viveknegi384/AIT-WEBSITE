import React from 'react'
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import { academicCalender } from '../../../data/AcademicsData/AcademicCalender';

const AcademicCalender = () => {
  return (
    <div>
      <h1  className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Academic Calendar</h1>

      <MultiplePdfCard items={academicCalender}  HeadingColor='text-sub_heading'
       />
    </div>
  )
}

export default AcademicCalender