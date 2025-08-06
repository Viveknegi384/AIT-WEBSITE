import React from "react";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import { history } from "../../../data/AboutAIT/HistoryData";
const HistoryOfAIT = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>History of AIT</h1>
      <HeadingPara items={history}></HeadingPara>
    </div>
  );
};

export default HistoryOfAIT;
