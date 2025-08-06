import React from "react";
import { Route, Routes } from "react-router-dom";
import Activities from "../../Pages/Research/Elements/Activity";
import FundedProjects from "../../Pages/Research/Elements/FundedProjects";
import IndustryCollaboration from "../../Pages/Research/Elements/IndustryCollaboration";
import MessageFromRD from "../../Pages/Research/Elements/MessageFromRD";
import Mous from "../../Pages/Research/Elements/Mous";
import News from "../../Pages/Research/Elements/News";
import Patents from "../../Pages/Research/Elements/Patents";
import Publication from "../../Pages/Research/Elements/Publication";
import RDproposals from "../../Pages/Research/Elements/RDproposals";
import Research from "../../Pages/Research/Research";

const ResearchRoutes = () => {
  return (
    <div>
      <Routes>
        <Route
          path=''
          element={<Research />}>
          <Route
            path='researchactivity'
            element={<Activities />}
          />
          <Route
            path='researchprojects'
            element={<FundedProjects />}
          />
          <Route
            path='researchindustry'
            element={<IndustryCollaboration />}
          />
          <Route
            path='researchmessage'
            element={<MessageFromRD />}
          />
          <Route
            path='researchmous'
            element={<Mous />}
          />
          <Route
            path='researchnews'
            element={<News />}
          />
          <Route
            path='researchpatents'
            element={<Patents />}
          />
          <Route
            path='researchpublication'
            element={<Publication />}
          />
          <Route
            path='researchrandd'
            element={<RDproposals />}
          />
        </Route>
      </Routes>
    </div>
  );
};

export default ResearchRoutes;
