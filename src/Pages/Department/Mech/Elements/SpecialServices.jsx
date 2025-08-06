import React from 'react'
import MultiLinkCard from '../../../../components/Cards/MultiLinkCard'

import MultiplePdfCard from '../../../../components/Cards/MultiplePdfCard'

import { items1 } from '../../../../components/DepartData/MechDepartmentData/SpecialServices/SpecialServicesData1'
import { items2 } from '../../../../components/DepartData/MechDepartmentData/SpecialServices/SpecialServicesData2'
import { items3 } from '../../../../components/DepartData/MechDepartmentData/SpecialServices/SpecialServicesData3'
import { items4 } from '../../../../components/DepartData/MechDepartmentData/SpecialServices/SpecialServicesData4'
import { items5 } from '../../../../components/DepartData/MechDepartmentData/SpecialServices/SpecialServicesData5'

function SpecialServices() {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Special Services</h1>

        <MultiplePdfCard items={items1} heading="Certificate Course in CFD" HeadingColor={"text-sub_heading"}></MultiplePdfCard>


        <MultiLinkCard items={items2} heading="Youtube Channels" HeadingColor={"text-sub_heading"}></MultiLinkCard>

        <MultiplePdfCard items={items3} heading="Wear and Friction Monitor" HeadingColor={"text-sub_heading"}></MultiplePdfCard>

        <MultiplePdfCard items={items4} heading="Value Added Courses(VAC)" HeadingColor={"text-sub_heading"}></MultiplePdfCard>
        
        <MultiLinkCard items={items5} heading="Automotive Models (Available for Demonstration)" HeadingColor={"text-sub_heading"}></MultiLinkCard>
        
    </div>  
  )
}

export default SpecialServices