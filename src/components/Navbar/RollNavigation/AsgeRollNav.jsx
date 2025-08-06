import React from 'react'
import { NavLink } from 'react-router-dom'

const AsgeRollNav = () => {
  return (
    <div className='mb-7'>
        <ul className='flex  max-w-fit lg:gap-4 gap-2 lg:text-[16px] sm:text-[12px] text-[10px] border-b '>
            <NavLink to={"comp-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>COMP-A</NavLink>
            <NavLink to={"comp-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>COMP-B</NavLink>
            <NavLink to={"it-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>IT-A</NavLink>
            <NavLink to={"it-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>IT-B</NavLink>
            <NavLink to={"entc-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>ENTC-A</NavLink>
            <NavLink to={"entc-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>ENTC-B</NavLink>
            <NavLink to={"mech"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>MECH</NavLink>
        </ul>
    </div>
  )

}

export default AsgeRollNav