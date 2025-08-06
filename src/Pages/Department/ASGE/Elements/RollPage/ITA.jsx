import React from 'react'
import DataGridDemo from '../../../../../components/Tables/RollTable'
import  { rows } from '../../../../../components/DepartData/AsgeDepartmentData/Roll/FE-ITA'
  

const ITA = () => {
  return (
    <div>
        <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  )
}

export default ITA