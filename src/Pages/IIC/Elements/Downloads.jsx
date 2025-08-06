import React from 'react'
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard"
import { download } from '../../../data/IICData/DownloadData'
import {IICcertificate} from "../../../assets/Images/Open/index"
const Downloads = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Downloads</h1>
       <MultiplePdfCard items={download} ></MultiplePdfCard>
       <img src={IICcertificate} alt="" className='w-[60%] mx-auto' />
    </div>
  )
}

export default Downloads