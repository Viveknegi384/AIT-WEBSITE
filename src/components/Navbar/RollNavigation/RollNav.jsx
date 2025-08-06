import React from 'react'
import { NavLink } from 'react-router-dom'

const RollNav = () => {
  return (
    <div className='mb-7'>
        <ul className='flex  max-w-fit lg:gap-4 gap-2 lg:text-[16px] sm:text-[12px] text-[10px] border-b '>
            <NavLink to={"seit-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE IT-A</NavLink>
            <NavLink to={"seit-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE IT-B</NavLink>
            <NavLink to={"teit"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE IT</NavLink>
            <NavLink to={"beit"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE IT</NavLink>
        </ul>
    </div>
  )

}

export default RollNav