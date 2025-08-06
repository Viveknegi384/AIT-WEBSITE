import React from 'react';
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';
import { formatAll } from '../../../data/FormsForDownload/FormatForFaculty';
const FormatForAll = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Formats for All</h1>
      <div>
        
        
        <MultiplePdfCard items={formatAll} heading="" HeadingColor='text-sub_heading' />
        
      </div>
    </div>
  )
}

export default FormatForAll