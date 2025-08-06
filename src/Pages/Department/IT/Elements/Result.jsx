import {
  IT_results,
  resultGraph,
} from "../../../../data/DepartmentData/ITDepartmentData/result";

import React, { useEffect, useState } from "react";
import SinglePdfCard from "../../../../components/Cards/SinglePdfCard";
import ToppersResult from "../../../../components/Department/ToppersResult";
import ResultGraph from "../../../../components/Department/ResultGraph";
import { getAllStudentTopper } from "../../../../services/operations/studentTopperAPI";
import { UniversityToppers } from "../../../../../public/files/departments/IT/Result/index";

// we can move this as well to data/../result
const item = [
  {
    id: 1,
    name: "University Rank Holder List",
    shadow: "shadow-box_shadow",
    link: UniversityToppers,
  },
];

function Result() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllStudentTopper()
      .then((result) => {
        setResults(result.filter((student) => student.departId === "IT"));
        setLoading(false);
      })
      .catch((error) =>
        console.error("Error fetching Student Results:", error)
      );
  }, []);

  const yearWiseToppers = {
    SE: results.filter((student) => student.year === "SE"),
    TE: results.filter((student) => student.year === "TE"),
    BE: results.filter((student) => student.year === "BE"),
  };

  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Result
      </h1>

      <div>
        <SinglePdfCard items={item}></SinglePdfCard>
      </div>

      <div>
        <h2 className="text-sub_heading text-h2 font-bold mb-4">
          Result Analysis
        </h2>
        <ResultGraph resultGraph={resultGraph} />
      </div>

      <ToppersResult
        results={yearWiseToppers}
        department="Information Technology"
        loading={loading}
      />
    </div>
  );
}

export default Result;
