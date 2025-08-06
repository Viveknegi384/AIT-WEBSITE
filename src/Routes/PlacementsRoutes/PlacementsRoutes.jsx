import React from "react";
import { Route, Routes } from "react-router-dom";

// Importing all placement-related pages
import Placement from "../../Pages/Placements/Placements.jsx";


import PlacementDetails from "../../Pages/Placements/Elements/PlacementDetails.jsx";
import PlacementBrochure from "../../Pages/Placements/Elements/PlacementBrochure.jsx";
import PlacementActivities from "../../Pages/Placements/Elements/PlacementActivities.jsx";
import PlacementContact from "../../Pages/Placements/Elements/PlacementContact.jsx";
import PlacementCell from "../../Pages/Placements/Elements/PlacementCell.jsx";
import TPCommittee from "../../Pages/Placements/Elements/PlacementCell/TPCommittee.jsx";
import TPCellDomains from "../../Pages/Placements/Elements/PlacementCell/TPCellDomains.jsx";
import PlacementOverview from "../../Pages/Placements/Elements/PlacementOverview.jsx";
import PlacementSummary from "../../Pages/Placements/Elements/PlacementOverview/PlacementSummary.jsx";
import PlacementHighlights from "../../Pages/Placements/Elements/PlacementOverview/PlacementHighlights.jsx";



// Creating the Placement routes with grouped sub-navigation
const PlacementsRoutes = () => {
  return (
    <Routes>
      {/* Main Placements page */}
      <Route path='' element={<Placement />}>
        
        {/* Grouped routes for About Placement Cell */}
        <Route path='placement-cell/*' element={<PlacementCell />}>
          <Route path='committee' element={<TPCommittee />} />
          <Route path='domains' element={<TPCellDomains />} />
        </Route>
        
        {/* Grouped routes for Placements Information */}
        <Route path='placements-overview/*' element={<PlacementOverview/>}>
          <Route path='summary' element={<PlacementSummary />} />
          <Route path='highlights' element={<PlacementHighlights />} />
        </Route>
        
        {/* Other routes */}
        <Route path='details' element={<PlacementDetails />} />
        <Route path='brochure' element={<PlacementBrochure />} />
        <Route path='activities' element={<PlacementActivities />} />
        <Route path='contact' element={<PlacementContact />} />
      </Route>
    </Routes>
  );
};

export default PlacementsRoutes;
