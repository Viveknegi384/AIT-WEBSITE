import React from 'react'
import SinglePdfCard from "../../../components/Cards/SinglePdfCard"
import { Links } from '../../../data/IICData/QuickLinksData'

const QuickLinks = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Quick Links</h1>
       <SinglePdfCard items={Links}></SinglePdfCard>
    </div>
  )
}

export default QuickLinks