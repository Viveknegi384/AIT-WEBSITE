import React from "react";
import "./App.css";
import { library } from "@fortawesome/fontawesome-svg-core";

import { fab } from "@fortawesome/free-brands-svg-icons";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";

import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home/Home";

import Clubs from "./Pages/Clubs/Clubs";

import NoticesTendersRoutes from "./Routes/NoticesTenders/NoticesTenders";
import NoticesTenders from "./Pages/Notices-Tender/Notices-Tender";
import Extension from "../src/Pages/ExentsionOfApproval/Extension";
import ItRoutes from "./Routes/DepartmentRoutes/IT/ItRoutes";
import EntcRoutes from "./Routes/DepartmentRoutes/Entc/EntcRoutes";
import MechRoutes from "./Routes/DepartmentRoutes/Mech/MechRoutes";

import CompRoutes from "./Routes/DepartmentRoutes/Comp/CompRoutes";
import AsgeRoutes from "./Routes/DepartmentRoutes/Asge/AsgeRoutes";

import AdmissionRoutes from "./Routes/AdmissionRoutes/AdmissionRoutes";

import MandatoryRoutes from "./Routes/MandatoryRoutes/MandatoryRoutes";

import NEP from "./Pages/NEP/NEP";
import NIRF from "./Pages/NIRF/NIRF";
import ARIIA from "./Pages/ARIIA/ARIIA";
import MandatoryFormRoutes from "./Routes/MandatoryFormsRoutes/MandatoryFormRoutes";
import NAACRoutes from "./Routes/NAACRoutes/NAACRoutes";

import Layout from "./Layout";

import ResearchRoutes from "./Routes/ResearchRoutes/ResearchRoutes";
import AcademicsRoutes from "./Routes/AcademicsRoutes/AcademicsRoutes";

import AboutUsRoutes from "./Routes/AboutUs/AboutUsRoutes";

import AdministrationRoutes from "./Routes/AdministrationRoutes/AdministrationRoutes";

import AlumniRoutes from "./Routes/AlumniRoutes/AlumniRoutes";

import PlacementsRoutes from "./Routes/PlacementsRoutes/PlacementsRoutes";

import ElibraryRoutes from "./Routes/Elibrary/ElibraryRoutes";
import StudentsRoute from "./Routes/StudentsRoutes/StudentsRoutes";
import CutSectionRoute from "./Routes/CutSectionRoutes/CutSectionRoute";
import BmwTwinRoute from "./Routes/BmwTwinRoutes/BmwTwinRoute";

import IICRoutes from "./Routes/IICRoutes/IICRoutes";

import NBARoutes from "./Routes/NBARoutes/NBARoutes";
import CyberSecurity from "./Pages/CyberSecurity/CyberSecurity";

import StudentGrievence from "./Pages/StudentGrievence/StudentGrievence";
import FormRoutes from "./Routes/FormsForDownload/FormRoutes";
import ARRoutes from "./Routes/DepartmentRoutes/AR/ARRoutes";

function App() {
  // useScrollToTop();
  return (
    <React.Fragment>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="" element={<Home />} />
          <Route path="alumni/*" element={<AlumniRoutes />} />
          <Route path="placements/*" element={<PlacementsRoutes />} />
          <Route path="clubs" element={<Clubs />} />

          {/* Department Routes */}

          <Route
            path="department/*"
            element={
              <>
                <ItRoutes />
                <EntcRoutes />
                <CompRoutes />
                <AsgeRoutes />
                <MechRoutes />
                <ARRoutes />
              </>
            }
          />

          {/* Bottom Navigation Routes */}
          <Route path="about-us/*" element={<AboutUsRoutes />} />
          <Route path="Cybercrimeawareness" element={<CyberSecurity />} />
          <Route path="student-grievence" element={<StudentGrievence />} />
          <Route path="students/*" element={<StudentsRoute />} />
          <Route path="academics/*" element={<AcademicsRoutes />} />
          <Route path="research/*" element={<ResearchRoutes />} />
          <Route path="admissions/*" element={<AdmissionRoutes />} />
          <Route path="admin/*" element={<AdministrationRoutes />} />

          {/* Other Routes */}
          <Route path="elibrary/*" element={<ElibraryRoutes />} />
          <Route path="mandatory/*" element={<MandatoryRoutes />} />
          <Route path="NEP" element={<NEP />} />
          <Route path="NIRF" element={<NIRF />} />
          <Route path="download-forms/*" element={<FormRoutes />} />
          <Route path="ARIIA" element={<ARIIA />} />
          <Route path="NIRF" element={<NIRF />} />
          <Route path="Extension" element={<Extension />} />
          <Route path="ARIIA" element={<ARIIA />} />
          <Route path="NAAC/*" element={<NAACRoutes />} />
          <Route path="IIC/*" element={<IICRoutes />} />
          <Route path="NBA/*" element={<NBARoutes />} />
          <Route path="IIC/*" element={<IICRoutes />} />
          <Route path="MandatoryForms/*" element={<MandatoryFormRoutes />} />
          <Route path="cut-section/*" element={<CutSectionRoute />} />
          <Route path="bmw-twin/*" element={<BmwTwinRoute />} />
        </Route>

        <Route path="Notices-Tender" element={<NoticesTenders />} />
        <Route path="Notices-Tender/*" element={<NoticesTendersRoutes />} />

        {/* <Route path="/*" element={<NotFoundPage />} /> */}
      </Routes>
    </React.Fragment>
  );
}

export default App;
library.add(fab, fas, far);
