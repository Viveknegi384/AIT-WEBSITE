import React from 'react'

import { GuestLecture, Workshops, IndustrialVisits } from '../../../../components/DepartData/MechDepartmentData/ActivityData/MechActivityData';
import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
function Activities() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Activities</h1>
      <div>
        <p className='text-gray_color text-xl font-medium my-4'>Workshops , Industrial Visits and Guest Lecture</p>
        <MultiplePdfCard items={Workshops} heading="Workshops/ Guest Lectures" HeadingColor='text-sub_heading' />
        <MultiplePdfCard items={IndustrialVisits} heading="Industrial Visits" HeadingColor='text-sub_heading' />
        {/* <MultiplePdfCard items={GuestLecture} heading="Guest Lectures" HeadingColor='text-sub_heading' /> */}
        
      </div>
    </div>
  );
}

export default Activities