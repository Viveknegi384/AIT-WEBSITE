import React from "react";
import { Link, NavLink } from "react-router-dom";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
import { schedule1, schedule2 } from "../../../data/AcademicsData/ExamSchedule";

const ExamSchedule = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        SPPU Exam Schedule
      </h1>

      <div className='my-7 font-medium'>
        <p>
          For any updates please check{" "}
          <NavLink
            to={
              "/http://collegecirculars.unipune.ac.in/sites/examdocs/Time%20Table%202nd%20Half%202019/Forms/AllItems.aspx"
            }>
            <span className='text-cblue-50'>
              SPPU website for Exam Time Table.
            </span>
          </NavLink>{" "}
          Dates May Change.
        </p>
      </div>

      <MultiplePdfCard items={schedule1} HeadingColor='text-sub_heading' />
    </div>
  );
};

export default ExamSchedule;
