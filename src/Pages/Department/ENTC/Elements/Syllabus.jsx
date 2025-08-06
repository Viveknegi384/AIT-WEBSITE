import React, { useState, useEffect } from "react";
import SinglePdfCard from "../../../../components/Cards/SinglePdfCard";
import { EntcSyllabus } from "../../../../components/DepartData/EntcDepartmentData/EntcSyllabusData/EntcSyllabusData";
import { getAllSyllabus } from "../../../../services/operations/syllabusAPI";
import SpinLoader from "../../../../components/Loaders/SpinLoader";
function Syllabus() {
  const [syllabus, setSyllabus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllSyllabus()
      .then((result) => {
        setSyllabus(result.filter((syllabus) => syllabus.departId === "ENTC"));
        setLoading(false);
      })
      .catch((error) =>
        console.error("Error fetching Student Results:", error)
      );
  }, []);
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Syllabus
      </h1>
      {loading ? (
        <SpinLoader />
      ) : (
        <div>
          <SinglePdfCard items={syllabus}></SinglePdfCard>
        </div>
      )}
    </div>
  );
}

export default Syllabus;
