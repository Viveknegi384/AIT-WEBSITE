
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import CutSection from '../../Pages/CutSection/CutSection'
import Description from '../../Pages/CutSection/Elements/Description'
import Photographs from '../../Pages/CutSection/Elements/Photographs'
import VideoLinks from '../../Pages/CutSection/Elements/VideoLinks'

const CutSectionRoute = () => {
  return (
    <>
        <Routes>
            <Route path='' element={<CutSection/>}>
                <Route path='description' element={<Description/>}/>
                <Route path='photographs' element={<Photographs/>}/>
                <Route path='videolinks' element={<VideoLinks/>}/>


            </Route>
        </Routes>
    </>
  )
}

export default CutSectionRoute
