import React from "react";
import { Route, Routes } from "react-router-dom";
import AboutUs from "../../Pages/AboutUs/AboutUs";
import DirectorsCorner from "../../Pages/AboutUs/elements/DirectorsCorner";
import LifeAtAIT from "../../Pages/AboutUs/elements/LifeAtAIT";
import GoverningBody from "../../Pages/AboutUs/elements/GoverningBody";
import HistoryOfAIT from "../../Pages/AboutUs/elements/HistoryOfAIT";
import Mess from "../../Pages/AboutUs/elements/LifeAtAIT/Mess";
import Library from "../../Pages/AboutUs/elements/LifeAtAIT/Library";
import Sports from "../../Pages/AboutUs/elements/LifeAtAIT/Sports";
import Cafeteria from "../../Pages/AboutUs/elements/LifeAtAIT/Cafeteria";
import Banking from "../../Pages/AboutUs/elements/LifeAtAIT/Banking";
import Shopping from "../../Pages/AboutUs/elements/LifeAtAIT/Shopping";
import Medical from "../../Pages/AboutUs/elements/LifeAtAIT/Medical";
import RO from "../../Pages/AboutUs/elements/LifeAtAIT/RO";
import Hostel from "../../Pages/AboutUs/elements/LifeAtAIT/Hostel";

const AboutUsRoutes = () => {
  return (
    <>
      <Routes>
        <Route
          path=''
          element={<AboutUs />}>
          <Route
            path='directors-corner'
            element={<DirectorsCorner />}></Route>

          <Route
            path='life-at-ait/*'
            element={<LifeAtAIT />}>
            <Route
              path='mess'
              element={<Mess />}></Route>
            <Route
              path='library'
              element={<Library />}></Route>
            <Route
              path='hostel'
              element={<Hostel />}></Route>
            <Route
              path='sports-gym'
              element={<Sports />}></Route>
            <Route
              path='cafeteria'
              element={<Cafeteria />}></Route>
            <Route
              path='banking'
              element={<Banking />}></Route>
            <Route
              path='shopping-complex'
              element={<Shopping />}></Route>
            <Route
              path='medical'
              element={<Medical />}></Route>
            <Route
              path='ro-water-plant'
              element={<RO />}></Route>
          </Route>

          <Route
            path='ait-governing-body'
            element={<GoverningBody />}></Route>
          <Route
            path='history-of-ait'
            element={<HistoryOfAIT />}></Route>
        </Route>
      </Routes>
    </>
  );
};

export default AboutUsRoutes;
