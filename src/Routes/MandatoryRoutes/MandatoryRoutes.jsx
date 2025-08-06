import Mandatory from "../../Pages/Mandatory/mandatory";
import { Route, Routes } from "react-router-dom";
import MandatoryInfo from "../../Pages/Mandatory/Elements/mandatoryInfo";
import StaffRelated from "../../Pages/Mandatory/Elements/staffRelated";
import StudentRelated from "../../Pages/Mandatory/Elements/studentRelated";
import Resources from "../../Pages/Mandatory/Elements/resources";
import Others from "../../Pages/Mandatory/Elements/others";

export default function MandatoryRoutes() {
  return (
    <Routes>
      <Route path="" element={<Mandatory />}>
        <Route index element={<MandatoryInfo />} />
        <Route path="student-related" element={<StudentRelated />} />
        
        <Route path="mandatory-information" element={<MandatoryInfo/>}/>
        <Route path="staff-related" element={<StaffRelated />} />
        <Route path="resources" element={<Resources />} />
        <Route path="others" element={<Others />} />
      </Route>
    </Routes>
  );
}
