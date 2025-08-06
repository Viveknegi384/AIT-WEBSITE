import React from 'react'
import PdfTable from '../../../../components/Tables/pdftable'
import { examTimetables } from '../../../../components/DepartData/AsgeDepartmentData/AsgeExamData/AsgeExamdata'



function Schedule() {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Exam Schedule</h1>
        <PdfTable items={examTimetables}></PdfTable>
    </div>
  )
}

export default Schedule