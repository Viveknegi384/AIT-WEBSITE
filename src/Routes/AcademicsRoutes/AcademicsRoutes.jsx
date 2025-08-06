import { Route, Routes } from "react-router-dom";
import PrincipalCorner from "../../Pages/Academics/Elements/PrincipalCorner";
import ExamSchedule from "../../Pages/Academics/Elements/ExamSchedule";
import AcademicCalender from "../../Pages/Academics/Elements/AcademicCalender";
import OBE from "../../Pages/Academics/Elements/OBE";
import Academics from "../../Pages/Academics/Academics";
import Library from "../../Pages/AboutUs/elements/LifeAtAIT/Library";

const AcademicsRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="" element={<Academics />}>
          <Route>
            <Route path="principals-corner" element={<PrincipalCorner />} />
            <Route path="exam-schedule" element={<ExamSchedule />} />
            <Route path="academic-calendar" element={<AcademicCalender />} />
            <Route path="obe" element={<OBE />} />
            <Route path="library" element={<Library />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default AcademicsRoutes;
