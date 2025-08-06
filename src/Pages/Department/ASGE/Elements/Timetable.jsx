import React from 'react'
import PdfTable from '../../../../components/Tables/pdftable'
import { timetables } from '../../../../components/DepartData/AsgeDepartmentData/AsgeTimeTableData/AsgeTimeTable';


function Timetable() {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Timetable</h1>
        <PdfTable items={timetables}/>
    </div>
  )
}

export default Timetable