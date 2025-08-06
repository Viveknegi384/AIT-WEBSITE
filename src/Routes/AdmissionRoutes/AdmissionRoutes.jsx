import React from "react";

import { Route, Routes } from "react-router-dom";
import Admissions from "../../Pages/Admissions/Admissions.jsx";
import GeneralInfo from "../../Pages/Admissions/Elements/GeneralInfo.jsx";
import FeesStructure from "../../Pages/Admissions/Elements/FeesStructure.jsx";
import EntranceExamination from "../../Pages/Admissions/Elements/EntranceExamination.jsx";
import Prospectus from "../../Pages/Admissions/Elements/Prospectus.jsx";
import Announcements from "../../Pages/Admissions/Elements/Announcements.jsx";
import MigrationToSETE from "../../Pages/Admissions/Elements/MigrationToSETE.jsx";
import AdmissionsME from "../../Pages/Admissions/Elements/AdmissionsME.jsx";
import FAQ from "../../Pages/Admissions/Elements/FAQ.jsx";
import ContactInformation from "../../Pages/Admissions/Elements/ContactInformation.jsx";
import BrightPlacements from "../../Pages/Admissions/Elements/BrightPlacements.jsx";

const AdmissionRoutes = () => {
  return (
    <Routes>
      <Route path='' element={<Admissions />}>
        <Route path='general-info' element={<GeneralInfo />} />
        <Route path='fees-structure' element={<FeesStructure />} />
        <Route path='entrance-exam' element={<EntranceExamination />} />
        <Route path='prospectus' element={<Prospectus />} />
        <Route path='announcements' element={<Announcements />} />
        <Route path='migration' element={<MigrationToSETE />} />
        <Route path='admissions-me' element={<AdmissionsME />} />
        <Route path='faq' element={<FAQ />} />
        <Route path='contact' element={<ContactInformation />} />
        <Route path='bright-placements' element={<BrightPlacements />} />
      </Route>
    </Routes>
  );
};

export default AdmissionRoutes;