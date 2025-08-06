import React from 'react'
import DataGridDemo from '../../../../../components/Tables/RollTable'
import { rows } from '../../../../../components/DepartData/EntcDepartmentData/Roll/BEB'

const BEEntcB = () => {
  return (
    <div>
        <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  )
}

export default BEEntcB