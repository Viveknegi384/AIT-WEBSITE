import React from 'react'
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable"
import { Col1, Col2, events } from '../../../data/IICData/EventsData'
const Events = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Events</h1>
       <ThreeColumnTable items={events} col1={Col1} col2={Col2}></ThreeColumnTable>
    </div>
  )
}

export default Events