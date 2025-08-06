import React from "react";
import { Route, Routes } from "react-router-dom";
import COMP from "../../../Pages/Department/Comp/Comp";
import AboutDepartment from "../../../Pages/Department/Comp/Elements/AboutDepartment";
import HODDesk from "../../../Pages/Department/Comp/Elements/HODDesk";
import Faculty from "../../../Pages/Department/Comp/Elements/Faculty";
import Roll from "../../../Pages/Department/Comp/Elements/Roll";
import Timetable from "../../../Pages/Department/Comp/Elements/Timetable";
import Schedule from "../../../Pages/Department/Comp/Elements/Schedule";
import Result from "../../../Pages/Department/Comp/Elements/Result";
import Activities from "../../../Pages/Department/Comp/Elements/Activities";
import SpecialServices from "../../../Pages/Department/Comp/Elements/SpecialServices";
import Syllabus from "../../../Pages/Department/Comp/Elements/Syllabus";
import Achievements from "../../../Pages/Department/Comp/Elements/Achievements";
import Research from "../../../Pages/Department/Comp/Elements/Research";
import Projects from "../../../Pages/Department/Comp/Elements/Projects";
import Industry from "../../../Pages/Department/Comp/Elements/Industry";
import Laboratories from "../../../Pages/Department/Comp/Elements/Laboratories";
import AAC from "../../../Pages/Department/Comp/Elements/AAC";
import Placement from "../../../Pages/Department/Comp/Elements/Placement";
import Magazine from "../../../Pages/Department/Comp/Elements/Magazine";
import SECompA from "../../../Pages/Department/Comp/Elements/Roll Pages/SECompA";
import SECompB from "../../../Pages/Department/Comp/Elements/Roll Pages/SECompB";
import TECompA from "../../../Pages/Department/Comp/Elements/Roll Pages/TECompA";
import TECompB from "../../../Pages/Department/Comp/Elements/Roll Pages/TECompB";
import BECompA from "../../../Pages/Department/Comp/Elements/Roll Pages/BECompA";
import BECompB from "../../../Pages/Department/Comp/Elements/Roll Pages/BECompB";
import MEComp from "../../../Pages/Department/Comp/Elements/Roll Pages/MEComp";

const CompRoutes = () => {
  return (
    <Routes>
      <Route path='comp' element={<COMP />}>
        <Route path='about' element={<AboutDepartment />} />
        <Route path="hod's" element={<HODDesk />} />
        <Route path='faculty' element={<Faculty />} />
        <Route path='student' element={<Roll />}>
          <Route path='secomp-a' element={<SECompA />} />
          <Route path='secomp-b' element={<SECompB />} />
          <Route path='tecomp-a' element={<TECompA />} />

          <Route path='tecomp-b' element={<TECompB />} />
          <Route path='becomp-a' element={<BECompA />} />
          <Route path='becomp-b' element={<BECompB />} />
          <Route path='mecomp' element={<MEComp />} />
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

export default CompRoutes;
