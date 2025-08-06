import React from 'react'
import AboutAlumni from "../../Pages/Alumni/Elements/AboutAlumni";
import AlumniContact from "../../Pages/Alumni/Elements/AlumniContact";
import AlumniLogin from "../../Pages/Alumni/Elements/AlumniLogin";
import AlumniMeetReport from "../../Pages/Alumni/Elements/AlumniMeetReport";
import Entrepreneur from "../../Pages/Alumni/Elements/Entrepreneurs";
import Illustrious from "../../Pages/Alumni/Elements/Illustrious";
import Memorandum from "../../Pages/Alumni/Elements/Memorandum";
import Rules from "../../Pages/Alumni/Elements/Rules";
import Alumni from '../../Pages/Alumni/Alumni';

import { Routes, Route } from 'react-router-dom'
const AlumniRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='' element={<Alumni />}>
                <Route path="about" element={<AboutAlumni/>}></Route>
                <Route path="contact" element={<AlumniContact/>}></Route>
                <Route path="login" element={<AlumniLogin/>}></Route>
                <Route path="meet-repots" element={<AlumniMeetReport/>}></Route>
                <Route path="entrepreneurs" element={<Entrepreneur/>}></Route>
                <Route path="illustrious" element={<Illustrious/>}></Route>
                <Route path="memorandum" element={<Memorandum/>}></Route>
                <Route path="rules-regulations" element={<Rules/>}></Route>
            </Route>
        </Routes>
    </div>
  )
}

export default AlumniRoutes