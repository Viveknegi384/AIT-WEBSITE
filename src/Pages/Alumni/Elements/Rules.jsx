import React from 'react'
import SinglePdfCard from '../../../components/Cards/SinglePdfCard'
import { RulesData } from '../../../data/AlumniData/RulesData'
const Rules = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Notices/ Rules & Regulations</h1>
      <SinglePdfCard items={RulesData}></SinglePdfCard>
    </div>
  )
}

export default Rules