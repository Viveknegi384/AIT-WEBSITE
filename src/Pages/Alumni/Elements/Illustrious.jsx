import React from 'react'
import { IllustriousData } from '../../../data/AlumniData/IllustriousData'
import SinglePdfCard from '../../../components/Cards/SinglePdfCard'
const Illustrious = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Illustrious Alumni</h1>
        <SinglePdfCard items={IllustriousData}></SinglePdfCard>
    </div>
  )
}

export default Illustrious