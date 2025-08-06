import React from 'react'
import PlacementTable from '../../../../components/Tables/PlacementTable'
import { placementData } from '../../../../components/DepartData/EntcDepartmentData/EntcPlacementData/EntcPlacementData'


function Placement() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Placement Record</h1>
      <PlacementTable items={placementData}></PlacementTable>
    </div>
  )
}

export default Placement