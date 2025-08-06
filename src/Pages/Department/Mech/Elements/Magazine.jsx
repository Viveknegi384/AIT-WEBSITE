import React from 'react'
import PdfTable from '../../../../components/Tables/pdftable'

const items = [
  
  "Activity E-Magazine 2020-21 Sem-II",
  "Activity E-Magazine 2020-21 Sem-I",
  "Activity E-Magazine 2019-20 Sem-II",
  "Activity E-Magazine 2019-20 Sem-I",
  "Activity E-Magazine 2018-19 Sem-II",
  "Activity E-Magazine 2018-19 Sem-I"
];

function Magazine() {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Magazine</h1>
        <PdfTable items={items}/>
    </div>
  )
}

export default Magazine