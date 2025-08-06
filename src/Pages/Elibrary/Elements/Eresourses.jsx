import React from 'react'
import Norbot from '../../../components/Button/Norbot'
import Col4TablewithLinks from '../../../components/Tables/Col4TablewithLinks'
import { Col4, EResodata } from '../../../data/ElibraryData/EresoursesData'
import { Col1, Col2, Col3 } from '../../../data/ResearchData/IndustryCollaborationData'
const Eresourses = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>ELibrary - Web OPAC (Online Public Access Catalogue)</h1>

      <Norbot title="For E-Library Click Me" link='http://14.139.108.229/w27/'></Norbot>
    
      <h2 className='text-h2 text-sub_heading font-bold mt-4'>Details of E-Resources Present in Library</h2>
      <br />
      <Col4TablewithLinks items={EResodata} col1={Col1} col2={Col2} col3={Col3} col4={Col4}></Col4TablewithLinks>
    </div>
  )
}

export default Eresourses