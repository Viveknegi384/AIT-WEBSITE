import React from 'react';
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';

import { itemFormats , format } from '../../../data/FormsForDownload/FormatForAll';
const FormatOfFaculty = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Formats for Faculty</h1>
      <div>
        
        <MultiplePdfCard items={itemFormats} heading="" HeadingColor='text-sub_heading' />
        <MultiplePdfCard items={format} heading="Format : Performance Appraisal Form/ACR (Apr 2023)" HeadingColor='text-sub_heading' />
        
      </div>
    </div>
  )
}

export default FormatOfFaculty