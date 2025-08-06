import React from 'react'
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard"
import { MeetReport } from '../../../data/AlumniData/MeetReportData'

const AlumniMeetReport = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Alumni Meet Reports</h1>
        <MultiplePdfCard items={MeetReport}></MultiplePdfCard>
    </div>
  )
}

export default AlumniMeetReport