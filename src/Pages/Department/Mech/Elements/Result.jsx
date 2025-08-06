import React, { useEffect, useState } from "react";
import { getAllStudentTopper } from "../../../../services/operations/studentTopperAPI";

import {
  MECH_results,
  resultGraph,
} from "../../../../data/DepartmentData/MechDepartmentData/result";
import ToppersResult from "../../../../components/Department/ToppersResult";
import ResultGraph from "../../../../components/Department/ResultGraph";

function Result() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    getAllStudentTopper()
      .then((result) =>
        setResults(result.filter((student) => student.departId === "MECH"))
      )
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
        <h2 className="text-sub_heading text-h2 font-bold mb-4">
          Result Analysis
        </h2>
        <ResultGraph resultGraph={resultGraph} />
      </div>

      <ToppersResult
        results={results}
        // results={yearWiseToppers}
        department="Mechanical"
      />
    </div>
  );
}

export default Result;
