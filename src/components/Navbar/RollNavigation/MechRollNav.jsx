import React from 'react'
import { NavLink } from 'react-router-dom'

const RollNav = () => {
  return (
    <div className='mb-7'>
        <ul className='flex  max-w-fit lg:gap-4 gap-2 lg:text-[16px] sm:text-[12px] text-[9px] border-b'>
            <NavLink to={"semech"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE MECH</NavLink>
            <NavLink to={"temech"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE MECH</NavLink>
            <NavLink to={"bemech"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE MECH</NavLink>
        </ul>
    </div>
  )

}

export default RollNav