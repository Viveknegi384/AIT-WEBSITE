import React from 'react'
import { NavLink } from 'react-router-dom'

const CompRollNav = () => {
  return (
    <div className='mb-7'>
        <ul className='flex  max-w-fit lg:gap-4 gap-2 lg:text-[16px] sm:text-[12px] text-[9px] border-b '>
            <NavLink to={"secomp-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE-A</NavLink>
            <NavLink to={"secomp-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>SE-B</NavLink>
            <NavLink to={"tecomp-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE-A</NavLink>
            <NavLink to={"tecomp-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>TE-B</NavLink>
            <NavLink to={"becomp-a"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE-A</NavLink>
            <NavLink to={"becomp-b"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>BE-B</NavLink>
            <NavLink to={"mecomp"} className={({ isActive }) => `duration-200 ${isActive ? "font-bold border-x-2 border-t-2 text-cblue-50" : "" } hover:font-semibold  px-2`}>ME(DS)</NavLink>
        </ul>
    </div>
  )

}

export default CompRollNav