import React from 'react'
import SinglePdfCard from "../../../components/Cards/SinglePdfCard"
import { memo } from '../../../data/AlumniData/MemorandumData'
const Memorandum = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Memorandum</h1>
      <SinglePdfCard items={memo}></SinglePdfCard>
    </div>
  )
}

export default Memorandum