import React from 'react'
import PdfTable from '../../../../components/Tables/pdftable'
import { MechExam } from '../../../../components/DepartData/MechDepartmentData/MechExamData/MechExamData'


function Schedule() {
  return (
    <div className=''>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Exam Schedule</h1>
        <PdfTable items={MechExam} className="text-black tracking-normal font-medium leading-6 pl-14"></PdfTable>
    </div>
  )
}

export default Schedule