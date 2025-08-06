import React from 'react'
import DataGridDemo from '../../../../../components/Tables/RollTable'
import { rows } from '../../../../../components/DepartData/MechDepartmentData/Roll/BE'



const BEMech = () => {
  return (
    <div>
        <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  )
}

export default BEMech