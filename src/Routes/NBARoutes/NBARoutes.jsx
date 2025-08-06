import React from "react";

import { Route, Routes } from "react-router-dom";


import NBAStatus from "../../Pages/NBA/Elements/NBAStatus.jsx";
import FacultyInfo from "../../Pages/NBA/Elements/FacultyInfo.jsx";
import StudentInfo from "../../Pages/NBA/Elements/StudentInfo.jsx";
import PlacementInfo from "../../Pages/NBA/Elements/PlacementInfo.jsx";
import NBA from "../../Pages/NBA/NBA.jsx";


const NBARoutes = () => {
  return (
    <Routes>
      <Route path='' element={<NBA />}>
        <Route path='nba-status' element={<NBAStatus />} />
        <Route path='faculty-info' element={<FacultyInfo />} />
        <Route path='student-info' element={<StudentInfo />} />
        <Route path='placement-info' element={<PlacementInfo />} />
        
      </Route>
    </Routes>
  );
};

export default NBARoutes;