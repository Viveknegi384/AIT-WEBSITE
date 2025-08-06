import React from "react";
import Col5Table from "../../../components/Tables/Col5Table";
import {
  columns,
  toppers,
} from "../../../data/StudentData/UniversityTooperdata";
import Table from "../../../components/Tables/Table";

const UniversityToppers = () => {
  return (
    <div className="overflow-x-scroll text-[0.75rem] sm:text-base">
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        University Toppers
      </h1>
      <Table columns={columns} items={toppers} />
      {/* <Col5Table
        items={tooper}
        col1={Col1}
        col2={Col2}
        col3={Col3}
        col4={Col4}
        col5={Col5}
        col6={Col6}
      ></Col5Table> */}
    </div>
  );
};

export default UniversityToppers;
