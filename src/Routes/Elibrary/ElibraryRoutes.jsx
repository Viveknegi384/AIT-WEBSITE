import React from 'react'

import AboutElibrary from "../../Pages/Elibrary/Elements/AboutElibrary";
import Ejournals from "../../Pages/Elibrary/Elements/Ejournals";
import Eresourses from "../../Pages/Elibrary/Elements/Eresourses";
import LibraryContact from "../../Pages/Elibrary/Elements/LibraryContact";
import LibraryResourses from "../../Pages/Elibrary/Elements/LibraryResourses";
import StaffMember from "../../Pages/Elibrary/Elements/StaffMember";
import UsefulLinks from "../../Pages/Elibrary/Elements/UsefulLinks";

import {Routes, Route} from 'react-router-dom'
import Elibrary from '../../Pages/Elibrary/Elibrary';
const ElibraryRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='' element={<Elibrary/>}>
                <Route path='e-library' element={<Eresourses/>}></Route>
                <Route path='about-library' element={<AboutElibrary/>}></Route>
                <Route path='staff-member' element={<StaffMember/>}></Route>
                <Route path='resources' element={<LibraryResourses/>}></Route>
                <Route path='ejournals' element={<Ejournals/>}></Route>
                <Route path='useful-links' element={<UsefulLinks/>}></Route>
                <Route path='contact' element={<LibraryContact/>}></Route>
            </Route>
        </Routes>
    </div>
  )
}

export default ElibraryRoutes