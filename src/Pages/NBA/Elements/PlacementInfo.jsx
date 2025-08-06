import React from 'react'
import { Heading } from '../../../components/Defaults';
import SinglePdfCard from '../../../components/Cards/SinglePdfCard';
import { placementInfo } from '../../../data/NBA/PlacementInfoData';

const PlacementInfo = () => {
  return (
    <div>
      <Heading text="Placement Info"/>
        
        <SinglePdfCard items={placementInfo}></SinglePdfCard>
    </div>
  )
}

export default PlacementInfo
