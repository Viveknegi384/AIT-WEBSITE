import React from "react";
import { Route, Routes } from "react-router-dom";

import Scholarship from "../../Pages/Students/elements/Scholarship";
import ScholarshipThroughAIT from "../../Pages/Students/elements/Scholarship/ScholarshipThroughAIT";
import ScholarshipDetails from "../../Pages/Students/elements/Scholarship/ScholarshipDetails";
import EducationLoan from "../../Pages/Students/elements/Scholarship/EducationLoan";
import SOP from "../../Pages/Students/elements/Scholarship/SOP";
import StudentChapter from "../../Pages/Students/elements/StudentChapter";
import MajorChapter from "../../Pages/Students/elements/StudentChapter/MajorChapter";
import IETEStudentForum from "../../Pages/Students/elements/StudentChapter/IETEStudentForum";
import IECell from "../../Pages/Students/elements/StudentChapter/IECell";
import UniversityToppers from "../../Pages/Students/elements/UniversityToppers";
import Honour from "../../Pages/Students/elements/Honour";
import Introduction from "../../Pages/Students/elements/Honour/Introduction";
import Policies from "../../Pages/Students/elements/Honour/Policies";
import Procedure from "../../Pages/Students/elements/Honour/Procedure";
import PenaltiesPunishments from "../../Pages/Students/elements/Honour/PenaltiesPunishments";
import Achievements from "../../Pages/Students/elements/Achievements";
import Rulebook from "../../Pages/Students/elements/Rulebook";
import EMagazine from "../../Pages/Students/elements/EMagazine";
import Annual from "../../Pages/Students/elements/EMagazine/Annual";
import Periodicals from "../../Pages/Students/elements/EMagazine/Periodicals";
import BulletinBoard from "../../Pages/Students/elements/BulletinBoard";

import Students from "../../Pages/Students/Students";

const StudentsRoute = () => {
  return (
    <>
      <Routes>
        <Route path="" element={<Students />}>
          <Route path="scholarship-details/*" element={<Scholarship />}>
            <Route path="sop" element={<SOP />} />
            <Route
              path="scholarship-through-ait"
              element={<ScholarshipThroughAIT />}
            />
            <Route
              path="scholarship-details"
              element={<ScholarshipDetails />}
            />
            <Route path="education-loan" element={<EducationLoan />} />
          </Route>

          <Route path="student-chapter/*" element={<StudentChapter />}>
            <Route path="major-chapter" element={<MajorChapter />} />
            <Route path="iete-student-forum" element={<IETEStudentForum />} />
            <Route path="ie-cell" element={<IECell />} />
          </Route>

          <Route path="university-toppers/*" element={<UniversityToppers />} />

          {/*Honour Code Sub-Routes  */}

          <Route path="honour-code/*" element={<Honour />}>
            <Route path="introduction" element={<Introduction />} />
            <Route path="policies" element={<Policies />} />
            <Route path="procedure" element={<Procedure />} />
            <Route
              path="penalties-punishments"
              element={<PenaltiesPunishments />}
            />
          </Route>

          <Route path="achievements" element={<Achievements />} />
          <Route path="rulebook" element={<Rulebook />} />

          {/* Magazine Sub Routes */}

          <Route path="e-magazine" element={<EMagazine />}>
            <Route path="annual" element={<Annual />} />
            <Route path="periodicals" element={<Periodicals />} />
          </Route>

          <Route path="bulletin-board" element={<BulletinBoard />} />
        </Route>
      </Routes>
    </>
  );
};

export default StudentsRoute;
