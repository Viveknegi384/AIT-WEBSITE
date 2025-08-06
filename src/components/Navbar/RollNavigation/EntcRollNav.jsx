import React from 'react'
import { NavLink } from 'react-router-dom'

const EntcRollNav = () => {
  return (
    <div className='mb-7'>
        <ul className='flex  max-w-fit lg:gap-4 gap-2 lg:text-[16px] sm:text-[12px] text-[9px] border-b'>
            <NavLink to={"seentc-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE ENTC-A</NavLink>
            <NavLink to={"seentc-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE ENTC-B</NavLink>
            <NavLink to={"teentc-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE ENTC-A</NavLink>
            <NavLink to={"teentc-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE ENTC-B</NavLink>
            <NavLink to={"beentc-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE ENTC-A</NavLink>
            <NavLink to={"beentc-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE ENTC-B</NavLink>
        </ul>
    </div>
  )

}

export default EntcRollNav