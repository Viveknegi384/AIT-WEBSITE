import React from 'react'
import SinglePdfCard from '../../../components/Cards/SinglePdfCard'
import { EnterData } from '../../../data/AlumniData/EntrepreneurData'

const Entrepreneurs = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Alumni Entrepreneurs</h1>
        <SinglePdfCard items={EnterData}></SinglePdfCard>
    </div>
  )
}

export default Entrepreneurs