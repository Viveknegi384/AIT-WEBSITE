import { Route, Routes } from "react-router-dom";
import Administration from "../../Pages/Administration/Administration";
import AdminAdministration from "../../Pages/Administration/Sections/adminAdministration";
import Jd from "../../Pages/Administration/Sections/Jd";
import AdminStaff from "../../Pages/Administration/Sections/AdminStaff";
import Grievance from "../../Pages/Administration/Sections/Grievence";
import AdminNotice from "../../Pages/Administration/Sections/adminNotice";

export default function AdministrationRoutes() {
  return (
    <>
      <Routes>
        <Route
          path=''
          element={<Administration />}>
          <Route
            path='administration'
            element={<AdminAdministration />}
          />
          <Route
            path='jd'
            element={<Jd />}
          />
          <Route
            path='adminStaff'
            element={<AdminStaff />}
          />
          <Route
            path='grievence'
            element={<Grievance />}
          />
          <Route
            path='adminNotice'
            element={<AdminNotice />}
          />
        </Route>
      </Routes>
    </>
  );
}
