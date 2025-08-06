import React from 'react'
import {  Heading } from '../../../components/Defaults';
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import { BranchName } from '../../../data/NBA/FacultyInfoData';


const FacultyInfo = () => {
  return (
    <div>
      <Heading text="Faculty Info"/>

      <MultiplePdfCard items={BranchName} HeadingColor='text-gray_color'></MultiplePdfCard> 
    </div>
  )
}

export default FacultyInfo
