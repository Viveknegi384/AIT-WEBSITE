import React from "react";
import ENTC from "../../../Pages/Department/ENTC/ENTC";
import AboutDepartment from "../../../Pages/Department/ENTC/Elements/AboutDepartment";
import HODDesk from "../../../Pages/Department/ENTC/Elements/HODDesk";
import Faculty from "../../../Pages/Department/ENTC/Elements/Faculty";
import Roll from "../../../Pages/Department/ENTC/Elements/Roll";
import Timetable from "../../../Pages/Department/ENTC/Elements/Timetable";
import Schedule from "../../../Pages/Department/ENTC/Elements/Schedule";
import Result from "../../../Pages/Department/ENTC/Elements/Result";
import Activities from "../../../Pages/Department/ENTC/Elements/Activities";
import SpecialServices from "../../../Pages/Department/ENTC/Elements/SpecialServices";
import Syllabus from "../../../Pages/Department/ENTC/Elements/Syllabus";
import Achievements from "../../../Pages/Department/ENTC/Elements/Achievements";
import Research from "../../../Pages/Department/ENTC/Elements/Research";
import Projects from "../../../Pages/Department/ENTC/Elements/Projects";
import Industry from "../../../Pages/Department/ENTC/Elements/Industry";
import Laboratories from "../../../Pages/Department/ENTC/Elements/Laboratories";
import AAC from "../../../Pages/Department/ENTC/Elements/AAC";
import Placement from "../../../Pages/Department/ENTC/Elements/Placement";
import Magazine from "../../../Pages/Department/ENTC/Elements/Magazine";
import { Route, Routes } from "react-router-dom";
import SEEntcA from "../../../Pages/Department/ENTC/Elements/RollPages/SEEntcA";
import SEEntcB from "../../../Pages/Department/ENTC/Elements/RollPages/SEEntcB";
import TEEntcA from "../../../Pages/Department/ENTC/Elements/RollPages/TEEntcA";
import TEEntcB from "../../../Pages/Department/ENTC/Elements/RollPages/TEEntcB";
import BEEntcA from "../../../Pages/Department/ENTC/Elements/RollPages/BEEntcA";
import BEEntcB from "../../../Pages/Department/ENTC/Elements/RollPages/BEEntcB";

const EntcRoutes = () => {
  return (
    <Routes>
      <Route
        path='entc'
        element={<ENTC />}>
        <Route
          path='about'
          element={<AboutDepartment />}
        />
        <Route
          path="hod's"
          element={<HODDesk />}
        />
        <Route
          path='faculty'
          element={<Faculty />}
        />
        <Route
          path='student'
          element={<Roll />}>
          <Route
            path='seentc-a'
            element={<SEEntcA />}
          />
          <Route
            path='seentc-b'
            element={<SEEntcB />}
          />
          <Route
            path='teentc-a'
            element={<TEEntcA />}
          />

          <Route
            path='teentc-b'
            element={<TEEntcB />}
          />
          <Route
            path='beentc-a'
            element={<BEEntcA />}
          />
          <Route
            path='beentc-b'
            element={<BEEntcB />}
          />
        </Route>
        <Route
          path='timetable'
          element={<Timetable />}
        />
        <Route
          path='exam'
          element={<Schedule />}
        />
        <Route
          path='result'
          element={<Result />}
        />
        <Route
          path='activities'
          element={<Activities />}
        />
        <Route
          path='special'
          element={<SpecialServices />}
        />
        <Route
          path='syllabus'
          element={<Syllabus />}
        />
        <Route
          path='achievements'
          element={<Achievements />}
        />
        <Route
          path='research'
          element={<Research />}
        />
        <Route
          path='projects'
          element={<Projects />}
        />
        <Route
          path='industry'
          element={<Industry />}
        />
        <Route
          path='laboratories'
          element={<Laboratories />}
        />
        <Route
          path='aac'
          element={<AAC />}
        />
        <Route
          path='placement'
          element={<Placement />}
        />
        <Route
          path='e-magazine'
          element={<Magazine />}
        />
      </Route>
    </Routes>
  );
};

export default EntcRoutes;
