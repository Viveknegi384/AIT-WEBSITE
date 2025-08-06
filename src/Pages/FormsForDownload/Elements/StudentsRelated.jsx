import React from 'react';
import MultiplePdfCard from '../../../components/Cards/MultiplePdfCard';


import { formatDocs, StudentIssue } from '../../../data/FormsForDownload/StudentDoc';

const StudentsRelated = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Formats for Faculty</h1>
      <div>
        
        <MultiplePdfCard items={StudentIssue} heading="" HeadingColor='text-sub_heading' />
        <MultiplePdfCard items={formatDocs} heading="Format : Performance Appraisal Form/ACR (Apr 2023)" HeadingColor='text-sub_heading' />
        
      </div>
    </div>
  )
}

export default StudentsRelated