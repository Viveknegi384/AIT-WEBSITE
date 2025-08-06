import React from 'react'

import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'
import { Cocurricular, StaffWorkshop, StudentVAD, StudentWorkshop } from '../../../../components/DepartData/EntcDepartmentData/EntcActivityData/EntcActivityData'
function Activities() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Activities</h1>

      <div>
        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>Staff Activities</h2>
        <MultiplePdfCard items={StaffWorkshop} heading="Workshops/ Seminars/Guest Lectures: Attended" HeadingColor='text-gray_color'></MultiplePdfCard>

        <h2 className='text-sub_heading font-bold text-h2 mb-4 '>Student Activities</h2>
        <MultiplePdfCard items={Cocurricular} heading="Co-curricular & Extra-curricular" HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard items={StudentVAD} heading="Value Added Courses" HeadingColor='text-gray_color'></MultiplePdfCard>

        <MultiplePdfCard items={StudentWorkshop} heading="Workshops/ Seminars/Guest Lectures: Organized" HeadingColor='text-gray_color'></MultiplePdfCard>
      </div>
    </div>
  )
}

export default Activities