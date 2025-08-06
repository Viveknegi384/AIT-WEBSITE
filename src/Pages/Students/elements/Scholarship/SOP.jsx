import React from 'react'

import SinglePdfCard from '../../../../components/Cards/SinglePdfCard';
import { SopData } from '../../../../data/StudentData/SOP';
const SOP = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Standard Operating Procedure</h1>
          <SinglePdfCard items={SopData}></SinglePdfCard>
        </div>
      );
}

export default SOP
