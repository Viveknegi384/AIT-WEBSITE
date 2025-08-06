import React from "react";

import { Route, Routes } from "react-router-dom";
import IT from "../../../Pages/Department/IT/IT";
import AboutDepartment from "../../../Pages/Department/IT/Elements/AboutDepartment";
import HODDesk from "../../../Pages/Department/IT/Elements/HODDesk";
import Faculty from "../../../Pages/Department/IT/Elements/Faculty";
import Roll from "../../../Pages/Department/IT/Elements/Roll";
import Timetable from "../../../Pages/Department/IT/Elements/Timetable";
import Schedule from "../../../Pages/Department/IT/Elements/Schedule";
import Result from "../../../Pages/Department/IT/Elements/Result";
import Activities from "../../../Pages/Department/IT/Elements/Activities";
import SpecialServices from "../../../Pages/Department/IT/Elements/SpecialServices";
import Syllabus from "../../../Pages/Department/IT/Elements/Syllabus";
import Achievements from "../../../Pages/Department/IT/Elements/Achievements";
import Research from "../../../Pages/Department/IT/Elements/Research";
import Projects from "../../../Pages/Department/IT/Elements/Projects";
import Industry from "../../../Pages/Department/IT/Elements/Industry";
import Laboratories from "../../../Pages/Department/IT/Elements/Laboratories";
import AAC from "../../../Pages/Department/IT/Elements/AAC";
import Placement from "../../../Pages/Department/IT/Elements/Placement";
import Magazine from "../../../Pages/Department/IT/Elements/Magazine";

import TEITRoll from "../../../Pages/Department/IT/Elements/ITRoll/TEITRoll";
import BEITRoll from "../../../Pages/Department/IT/Elements/ITRoll/BEITRoll";
import SEITBRoll from "../../../Pages/Department/IT/Elements/ITRoll/SEITBRoll";
import SEITARoll from "../../../Pages/Department/IT/Elements/ITRoll/SEITARoll";

const ItRoutes = () => {
  return (
    <Routes>
      <Route
        path='it'
        element={<IT />}>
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
            path='seit-a'
            element={<SEITARoll />}
          />
          <Route
            path='seit-b'
            element={<SEITBRoll />}
          />
          <Route
            path='teit'
            element={<TEITRoll />}
          />
          <Route
            path='beit'
            element={<BEITRoll />}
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

export default ItRoutes;

{
  /* <Routes>
        <Route path="/it" element={<IT />}>
          <Route path="/it/about" element={<AboutDepartment />} />
          <Route path="/it/hods" element={<HODDesk />} />
          <Route path="/it/faculty" element={<Faculty />} />
          <Route path="/it/student" element={<Roll />} />
          <Route path="/it/timetable" element={<Timetable />} />
          <Route path="/it/exam" element={<Schedule />} />
          <Route path="/it/result" element={<Result />} />
          <Route path="/it/activities" element={<Activities />} />
          <Route path="/it/special" element={<SpecialServices />} />
          <Route path="/it/syllabus" element={<Syllabus />} />
          <Route path="/it/achievements" element={<Achievements />} />
          <Route path="/it/research" element={<Research />} />
          <Route path="/it/projects" element={<Projects />} />
          <Route path="/it/industry" element={<Industry />} />
          <Route path="/it/laboratories" element={<Laboratories />} />
          <Route path="/it/aac" element={<AAC />} />
          <Route path="/it/placement" element={<Placement />} />
          <Route path="/it/e-magazine" element={<Magazine />} />
        </Route>
      </Routes> */
}
