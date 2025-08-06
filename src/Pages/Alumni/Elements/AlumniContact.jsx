import React from 'react'
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable"
import { Contact } from '../../../data/AlumniData/ContactData'
import { Col1, Col2, Col3 } from '../../../data/AboutAIT/GoverningBodydata'
const AlumniContact = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Contact Us</h1>
      <ThreeColumnTable items={Contact} col1={Col1} col2={Col2} col3={Col3}></ThreeColumnTable>
    </div>
  )
}

export default AlumniContact