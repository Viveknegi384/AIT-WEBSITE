import React from 'react'
import SinglePdfCard from '../../../components/Cards/SinglePdfCard'
import { certificate } from '../../../data/IICData/CertificateData'
const Certificates = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Certificates</h1>
       <SinglePdfCard items={certificate}></SinglePdfCard>
    </div>
  )
}

export default Certificates