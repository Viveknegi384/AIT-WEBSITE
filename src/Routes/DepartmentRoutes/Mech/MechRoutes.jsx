import React from "react";
import { Route, Routes } from "react-router-dom";
import Mech from "../../../Pages/Department/Mech/Mech";
import AboutDepartment from "../../../Pages/Department/Mech/Elements/AboutDepartment";
import HODDesk from "../../../Pages/Department/Mech/Elements/HODDesk";
import Faculty from "../../../Pages/Department/Mech/Elements/Faculty";
import Roll from "../../../Pages/Department/Mech/Elements/Roll";
import Timetable from "../../../Pages/Department/Mech/Elements/Timetable";
import Schedule from "../../../Pages/Department/Mech/Elements/Schedule";
import Result from "../../../Pages/Department/Mech/Elements/Result";
import Activities from "../../../Pages/Department/Mech/Elements/Activities";
import SpecialServices from "../../../Pages/Department/Mech/Elements/SpecialServices";
import Syllabus from "../../../Pages/Department/Mech/Elements/Syllabus";
import Achievements from "../../../Pages/Department/Mech/Elements/Achievements";
import Research from "../../../Pages/Department/Mech/Elements/Research";
import Projects from "../../../Pages/Department/Mech/Elements/Projects";
import Industry from "../../../Pages/Department/Mech/Elements/Industry";
import Laboratories from "../../../Pages/Department/Mech/Elements/Laboratories";
import AAC from "../../../Pages/Department/Mech/Elements/AAC";
import Placement from "../../../Pages/Department/Mech/Elements/Placement";
import Magazine from "../../../Pages/Department/Mech/Elements/Magazine";
import SEMech from "../../../Pages/Department/Mech/Elements/RollPages/SEMech";
import TEMech from "../../../Pages/Department/Mech/Elements/RollPages/TEMech";
import BEMech from "../../../Pages/Department/Mech/Elements/RollPages/BEMech";

const MechRoutes = () => {
  return (
    <Routes>
      <Route path='mech' element={<Mech />}>
        <Route path='about' element={<AboutDepartment />} />
        <Route path="hod's" element={<HODDesk />} />
        <Route path='faculty' element={<Faculty />} />
        <Route path='student' element={<Roll />}>
          <Route path='semech' element={<SEMech />} />
          <Route path='temech' element={<TEMech />} />
          <Route path='bemech' element={<BEMech />} />
        </Route>
        <Route path='timetable' element={<Timetable />} />
        <Route path='exam' element={<Schedule />} />
        <Route path='result' element={<Result />} />
        <Route path='activities' element={<Activities />} />
        <Route path='special' element={<SpecialServices />} />
        <Route path='syllabus' element={<Syllabus />} />
        <Route path='achievements' element={<Achievements />} />
        <Route path='research' element={<Research />} />
        <Route path='projects' element={<Projects />} />
        <Route path='industry' element={<Industry />} />
        <Route path='laboratories' element={<Laboratories />} />
        <Route path='aac' element={<AAC />} />
        <Route path='placement' element={<Placement />} />
        <Route path='e-magazine' element={<Magazine />} />
      </Route>
    </Routes>
  );
};

export default MechRoutes;
