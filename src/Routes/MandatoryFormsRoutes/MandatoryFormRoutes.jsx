import MandatoryForms from "../../Pages/Mandatory/MandatoryForms/MandatoryForms";
import AllForms from '../../Pages/Mandatory/MandatoryForms/Elements/AllForms'
import FacultyForms from "../../Pages/Mandatory/MandatoryForms/Elements/FacultyForms";
import StudentForms from "../../Pages/Mandatory/MandatoryForms/Elements/StudentForms";
import { Route,Routes } from "react-router-dom";

import React from 'react'

export default function MandatoryFormRoutes() {
  return (
    <>
    
    <Routes>
        <Route path="" element = {<MandatoryForms/>}>
        {/* <Route index element={<StudentForms />} /> */}
        <Route path="StudentForms"  element={<StudentForms/>}/>
        <Route path="FacultyForms"  element={<FacultyForms/>}/>
        <Route path="AllForms"  element={<AllForms/>}/>
        
        </Route>

        </Routes>
        </>
  )
}
