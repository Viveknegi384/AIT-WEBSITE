import React from "react";
import ImportantFormsCard from "../../../components/Cards/ImportantFormsCard";
import {
  cybersecurity,
  testimonial,
  forms,
  scholarship,
  student,
  campusforms,
} from "../../../assets/Images/QuickLinksIcon";

const imageMap = {
  cybersecurity,
  testimonial,
  forms,
  scholarship,
  student,
};

const ImportantForms = () => {
  return (
    <div className="bg-gradient-to-r from-white to-cblue m-auto">
      <div className="max-w-[1536px] my-12 flex flex-col md_custom:flex-row flex-wrap m-auto md justify-center items-center md_custom:gap-16">
        <div className="flex flex-col justify-center p-10">
          <h1 className="text-blue-900 font-bold text-3xl mb-2 text-left">
            Campus Services & Forms
          </h1>
          {/* <p className="text-heading text-xs max-w-[256px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate,
            cumque dolr.
          </p> */}
          <img
            src={campusforms}
            alt=""
            className="hidden md_custom:block w-[180px] pt-10"
          />
        </div>

        <div className="flex flex-col justify-center items-start gap-8 sm:px-4 my-10">
          <ImportantFormsCard
            title="Cyber Security/Crime Awareness"
            image={imageMap["cybersecurity"]}
            link="Cybercrimeawareness"
          />

          <ImportantFormsCard
            title="Forms for Downloading"
            image={imageMap["forms"]}
            link="download-forms/student-related"
          />

          <ImportantFormsCard
            title="Scholarships/Edu Loan"
            image={imageMap["scholarship"]}
            link="students/scholarship-details/sop"
          />

          <ImportantFormsCard
            title="Student Grievance Redressal"
            image={imageMap["student"]}
            link="student-grievence"
          />
        </div>
      </div>
    </div>
  );
};

export default ImportantForms;
