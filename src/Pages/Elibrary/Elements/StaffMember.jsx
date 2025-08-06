import React from 'react'
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable"
import { staff } from '../../../data/ElibraryData/StaffMemberData'
import { Col1, Col2, Col3 } from '../../../data/ElibraryData/StaffMemberData'
const StaffMember = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Library Staff Members</h1>

        <ThreeColumnTable items={staff} col1={Col1} col2={Col2} col3={Col3}></ThreeColumnTable>
    </div>
  )
}

export default StaffMember