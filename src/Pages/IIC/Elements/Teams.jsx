import React from 'react'
import Col5Table from '../../../components/Tables/Col5Table'
import { Col1, Col2, Col3, Col4, Col5, ExternalMembers, FacultyMembers, StudentMembers, head } from '../../../data/IICData/TeamData'
import HeadingBullet from "../../../components/HeadingBullet/HeadingBullet"
const Teams = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>IIC 6.0 Council Member List</h1>
       <h2 className='text-sub_heading text-h2 font-bold mb-3'>IIC ID : IC201810352</h2>
       <HeadingBullet items={head}></HeadingBullet>
       <br />
       <h2 className='text-sub_heading text-h2 font-bold mb-3'>Faculty Member</h2>
       <Col5Table items={FacultyMembers} col1={Col1} col2={Col2} col3={Col3} col4={Col4} col5={Col5}></Col5Table>
       <h2 className='text-sub_heading text-h2 font-bold mb-3'>Student Member</h2>
       <Col5Table items={StudentMembers} col1={Col1} col2={Col2} col3={Col3} col4={Col4} col5={Col5}></Col5Table>
       <h2 className='text-sub_heading text-h2 font-bold mb-3'>External Member</h2>
       <Col5Table items={ExternalMembers} col1={Col1} col2={Col2} col3={Col3} col4={Col4} col5={Col5}></Col5Table>
    </div>
  )
}

export default Teams