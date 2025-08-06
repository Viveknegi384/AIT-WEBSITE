import React from 'react'
import Norbot from "../../../components/Button/Norbot"
const AlumniLogin = () => {
  return (
    <div>
        <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Alumni Login</h1>

        <div className='flex gap-4 items-center'>
            <p className='text-h3 text-gray_color font-bold'>Alumni Login : </p>
            <Norbot title = "Click Me" link='https://alumni.aitpune.edu.in/'></Norbot>
        </div>
    </div>
  )
}

export default AlumniLogin