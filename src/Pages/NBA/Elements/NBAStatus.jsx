import React from 'react'
import {Heading, Table } from '../../../components/Defaults';
import * as data from '../../../data/NBA/NBAStatusData';

import SinglePdfCard from '../../../components/Cards/SinglePdfCard';
import { pdfNba } from '../../../data/NBA/NBAStatusData';

const NBAStatus = () => {
  return (
    <div>
      <Heading text="NBA Status For All Departments"/>
        
      <SinglePdfCard items={data.pdfNba}></SinglePdfCard>

      <Table.four items={data.Data} col1={data.col1} col2={data.col2} col3={data.col3} col4={data.col4}/>
      
    </div>
  )
}

export default NBAStatus
