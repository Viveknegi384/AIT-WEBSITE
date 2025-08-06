import NoticesTenders from "../../Pages/Notices-Tender/Notices-Tender";
import Notices from "../../Pages/Notices-Tender/Elements/Notices";
import Tenders from "../../Pages/Notices-Tender/Elements/Tenders";
import LatestEvent from "../../Pages/Notices-Tender/Elements/LatestEvents";
import { Route,Routes } from "react-router-dom";

import React from 'react'

export default function NoticesTendersRoutes() {
  return (
    
    <Routes>
      <Route path="" element={<NoticesTenders/>}>
        <Route index element={<Notices/>} />
        <Route path="notices" element={<Notices />} />
        <Route path="tenders" element={<Tenders/>}/>
        <Route path="latestevents" element={<LatestEvent />} />
      </Route>
    </Routes>
    
  )
}

