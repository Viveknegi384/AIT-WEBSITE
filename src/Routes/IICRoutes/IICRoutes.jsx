import React from 'react'
import Certificates from '../../Pages/IIC/Elements/Certificates'
import Downloads from '../../Pages/IIC/Elements/Downloads'
import Events from '../../Pages/IIC/Elements/Events'
import IICabout from '../../Pages/IIC/Elements/IICabout'
import IICcontact from '../../Pages/IIC/Elements/IICcontact'
import QuickLinks from '../../Pages/IIC/Elements/QuickLinks'
import Teams from '../../Pages/IIC/Elements/Teams'
import IIC from '../../Pages/IIC/IIC'

import { Routes, Route } from 'react-router-dom'
const IICRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='' element={<IIC/>}>
                <Route path='iic-about' element={<IICabout/>} /> 
                <Route path='teams' element={<Teams/>}/> 
                <Route path='events' element={<Events/>}/> 
                <Route path='downloads' element={<Downloads/>}/> 
                <Route path='contactus' element={<IICcontact/>}/> 
                <Route path='quick-links' element={<QuickLinks/>}/> 
                <Route path='certificates' element={<Certificates/>}/> 
            </Route>
        </Routes>
    </div>
  )
}

export default IICRoutes