import React from "react";
import ResultCard from "../Cards/ResultCard";
import SpinLoader from "../Loaders/SpinLoader";
function ToppersResult({ results, department, session = "2023-24", loading }) {
  return (
    <>
      {Object.keys(results).map((year) => {
        return (
          <div className="mb-8" key={year}>
            <div>
              <h2 className="text-sub_heading text-h2 font-bold mb-4">
                {year} {department} {session}
              </h2>
            </div>
            {loading ? (
              <SpinLoader />
            ) : (
              <ResultCard result={results[year]}></ResultCard>
            )}
          </div>
        );
      })}
    </>
  );
}

export default ToppersResult;
