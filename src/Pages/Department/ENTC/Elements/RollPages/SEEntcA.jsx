import React from 'react'
import DataGridDemo from '../../../../../components/Tables/RollTable'
import { rows } from '../../../../../components/DepartData/EntcDepartmentData/Roll/SEA'

const SEEntcA = () => {
  return (
    <div>
        <DataGridDemo rows={rows}></DataGridDemo>
    </div>
  )
}

export default SEEntcA