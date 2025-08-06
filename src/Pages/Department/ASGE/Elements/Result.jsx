import React, { useEffect, useState } from "react";
import { getAllStudentTopper } from "../../../../services/operations/studentTopperAPI";
import ToppersResult from "../../../../components/Department/ToppersResult";

function Result() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllStudentTopper()
      .then((result) => {
        setResults(result.filter((student) => student.departId === "ASGE"));
        setLoading(false);
      })
      .catch((error) =>
        console.error("Error fetching Student Results:", error)
      );
  }, []);

  const yearWiseToppers = {
    FE: results.filter((student) => student.year === "FE"),
  };
  return (
    <div>
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Result
      </h1>
      <div className="mb-8 justify-between ">
        <ToppersResult
          results={yearWiseToppers}
          department="Applied Science and General Engineering"
          year="(23-24 Sem I)"
          loading={loading}
        />
      </div>
    </div>
  );
}

export default Result;
