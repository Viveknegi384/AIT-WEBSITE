import React from "react";

import { Route, Routes } from "react-router-dom";
import NAAC from "../../Pages/NAAC/NAAC.jsx";
import IQAC from "../../Pages/NAAC/Elements/IQAC.jsx";
import AQAR from "../../Pages/NAAC/Elements/AQAR.jsx";
import SSR from "../../Pages/NAAC/Elements/SSR.jsx";
import DVVClarification from "../../Pages/NAAC/Elements/DVVClarification.jsx";
import AdditionalInformation from "../../Pages/NAAC/Elements/AdditionalInformation.jsx";
import Certificates from "../../Pages/NAAC/Elements/Certificates.jsx";

const NAACRoutes = () => {
  return (
    <Routes>
      <Route path='' element={<NAAC />}>
        <Route path='iqac' element={<IQAC />} />
        <Route path='aqar' element={<AQAR />} />
        <Route path='ssr' element={<SSR />} />
        <Route path='dvv' element={<DVVClarification />} />
        <Route path='additional-info' element={<AdditionalInformation />} />
        <Route path='certificates' element={<Certificates />} />
      </Route>
    </Routes>
  );
};

export default NAACRoutes;