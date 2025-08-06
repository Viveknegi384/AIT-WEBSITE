import React from 'react'
import { Routes,Route } from 'react-router-dom'
import BmwTwin from '../../Pages/BmwTwin/BmwTwin'
import Description from '../../Pages/BmwTwin/Elements/Description'
import VideoLink from '../../Pages/BmwTwin/Elements/VideoLink'

const BmwTwinRoute = () => {
  return (
    <div>
      <Routes>
            <Route path='' element={<BmwTwin/>}>
                <Route path='description' element={<Description/>}/>
                
                <Route path='videolink' element={<VideoLink/>}/>


            </Route>
        </Routes>
    </div>
  )
}

export default BmwTwinRoute
