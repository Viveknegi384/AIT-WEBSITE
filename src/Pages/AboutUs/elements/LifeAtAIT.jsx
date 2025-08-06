import React from 'react'
import { Outlet } from 'react-router-dom'

const LifeAtAIT = () => {
  return (
    <>
      <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Life at AIT</h1>
        <Outlet/> 
      </div>
    </>
  )
}

export default LifeAtAIT