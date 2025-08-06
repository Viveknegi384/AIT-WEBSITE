import React from "react";
import { Route, Routes } from "react-router-dom";
import ASGE from "../../../Pages/Department/ASGE/ASGE";
import HODDesk from "../../../Pages/Department/ASGE/Elements/HODDesk";
import Faculty from "../../../Pages/Department/ASGE/Elements/Faculty";
import Roll from "../../../Pages/Department/ASGE/Elements/Roll";
import Timetable from "../../../Pages/Department/ASGE/Elements/Timetable";
import Schedule from "../../../Pages/Department/ASGE/Elements/Schedule";
import Result from "../../../Pages/Department/ASGE/Elements/Result";
import Activities from "../../../Pages/Department/ASGE/Elements/Activities";
import Syllabus from "../../../Pages/Department/ASGE/Elements/Syllabus";
import Research from "../../../Pages/Department/ASGE/Elements/Research";
import Projects from "../../../Pages/Department/ASGE/Elements/Projects";
import Industry from "../../../Pages/Department/ASGE/Elements/Industry";
import Laboratories from "../../../Pages/Department/ASGE/Elements/Laboratories";

import CompA from "../../../Pages/Department/ASGE/Elements/RollPage/CompA";
import CompB from "../../../Pages/Department/ASGE/Elements/RollPage/CompB";
import ITA from "../../../Pages/Department/ASGE/Elements/RollPage/ITA";
import ITB from "../../../Pages/Department/ASGE/Elements/RollPage/ITB";
import EntcA from "../../../Pages/Department/ASGE/Elements/RollPage/EntcA";
import EntcB from "../../../Pages/Department/ASGE/Elements/RollPage/EntcB";
import Mech from "../../../Pages/Department/ASGE/Elements/RollPage/Mech";

const AsgeRoutes = () => {
  return (
    <Routes>
      <Route path='asge' element={<ASGE />}>
        <Route path="hod's" element={<HODDesk />} />
        <Route path='faculty' element={<Faculty />} />
        <Route path='student' element={<Roll />}>
          <Route path='comp-a' element={<CompA />} />
          <Route path='comp-b' element={<CompB />} />
          <Route path='it-a' element={<ITA />} />

          <Route path='it-b' element={<ITB />} />
          <Route path='entc-a' element={<EntcA />} />
          <Route path='entc-b' element={<EntcB />} />
          <Route path='mech' element={<Mech />} />
        </Route>
        <Route path='timetable' element={<Timetable />} />
        <Route path='exam' element={<Schedule />} />
        <Route path='result' element={<Result />} />
        <Route path='activities' element={<Activities />} />
        <Route path='syllabus' element={<Syllabus />} />
        <Route path='research' element={<Research />} />
        <Route path='projects' element={<Projects />} />
        <Route path='industry' element={<Industry />} />
        <Route path='laboratories' element={<Laboratories />} />
      </Route>
    </Routes>
  );
};

export default AsgeRoutes;
