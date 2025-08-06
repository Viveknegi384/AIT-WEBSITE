import React from 'react'
import PdfTable from '../../../../components/Tables/pdftable'
import { IeteForum } from '../../../../data/StudentData/IETEforum'

const IETEStudentForum = () => {

  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>IETE Student Forum</h1>
      <PdfTable items={IeteForum} />
    </div>
  )
  
}

export default IETEStudentForum
