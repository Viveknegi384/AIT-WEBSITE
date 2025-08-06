import FormatForAll from "../../Pages/FormsForDownload/Elements/FormatForAll";
import FormatOfFaculty from "../../Pages/FormsForDownload/Elements/FormatOfFaculty";
import StudentsRelated from "../../Pages/FormsForDownload/Elements/StudentsRelated";
import DownloadForm from "../../Pages/FormsForDownload/DownloadForm"
import { Route, Routes } from "react-router-dom";


export default function FormRoutes() {
  return (
    <Routes>
      <Route path='' element={<DownloadForm/>}>
        <Route path="student-related" element={<StudentsRelated/>} />
          <Route path="format-faculty" element={<FormatOfFaculty/>} />
          <Route path="format-all" element={<FormatForAll/>} />
      </Route>
    </Routes>
  );
}
