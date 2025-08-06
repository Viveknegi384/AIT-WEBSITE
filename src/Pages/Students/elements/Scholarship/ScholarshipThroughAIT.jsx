import React from 'react'
import SinglePdfCard from '../../../../components/Cards/SinglePdfCard';
import { ScholarshipAIT } from '../../../../data/StudentData/ScholarshipThroughAIT';

const ScholarshipThroughAIT = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Scholarship Through AIT</h1>
          <SinglePdfCard items={ScholarshipAIT}></SinglePdfCard>
        </div>
      );
}

export default ScholarshipThroughAIT
