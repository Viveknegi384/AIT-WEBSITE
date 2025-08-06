import React from 'react'
import ThreeColumnTable  from "../../../components/Tables/ThreeColumnTable"
import { Data,Col1,Col2,Col3, Table } from '../../../data/AboutAIT/GoverningBodydata'

const GoverningBody = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>AIT Governing Body(GB)</h1>
      <p className='text-h3 text-gray_color font-Semibold'>Governing Body of AIT at functional level has been constituted as per AICTE Guidelines</p>
      <br />
      <ThreeColumnTable items={Data} col1={Col1} col2={Col2} col3={Col3}></ThreeColumnTable>
      <br />
      <h2 className='text-heading font-bold text-h1'>Member of College Development Committee (Notice)</h2>
      <br />
      <p className='text-base text-gray_color font-Semibold'>For day to day governance and management there is a College Development Committee as per Maharashtra Public University Act 2016.
      <br /> Note: Tenure of CDC Member is valid till 06 Nov 2027 wef 7 Nov 2022.</p>
      <br />
      <ThreeColumnTable items={Table} col1={Col1} col2={Col2} col3={Col3}></ThreeColumnTable>

    </div>
  )
}

export default GoverningBody