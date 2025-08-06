import {
  BEITInsem,
  BEITPRORTWProjectExamTImeTable202324SemII,
  BETEITExamTimeTableCombined,
  BEINSEMEXAMTIMETABLESEMI2024,
  INSEMSEM1202223,
  SEITPRORExamTimeTable202324SemII,
  SEITPRORTimeTableSEMI202324,
  TEBEITPRORTimeTable202324SemICombined,
  TEITPRORExamTimeTable202324SemII,
  TEINSEMEXAMTIMETABLESEMI2024,
} from "../../../../public/files/departments/IT/Exam Schedule/index";

const examSchedule = [
  {
    name: "SPPU BE IT INSEM EXAM TIMETABLE SEM-I 2024-25",
    link: BEINSEMEXAMTIMETABLESEMI2024,
  },
  {
    name: "SPPU TE IT INSEM EXAM TIMETABLE SEM-I 2024-25",
    link: TEINSEMEXAMTIMETABLESEMI2024,
  },
  {
    name: "SPPU PR/OR Sem II Exam 2023-24 Timetable (SE)",
    link: SEITPRORExamTimeTable202324SemII,
  },
  {
    name: "SPPU PR/OR Sem II Exam 2023-24 Timetable (TE)",
    link: TEITPRORExamTimeTable202324SemII,
  },
  {
    name: "SPPU PR/OR Sem II Exam 2023-24 Timetable (BE)",
    link: BEITPRORTWProjectExamTImeTable202324SemII,
  },
  {
    name: "SPPU PR/OR Sem I Exam 2023-24 Timetable (SE)",
    link: SEITPRORTimeTableSEMI202324,
  },
  {
    name: "SPPU PR/OR Sem I Exam 2023-24 Timetable (TE/ BE)",
    link: BETEITExamTimeTableCombined,
  },
  {
    name: "SPPU Insem Sem I Exam 2023-24 Timetable (BE)",
    link: BEITInsem,
  },
  {
    name: "SPPU Pr/Or/TW Sem I Exam 2022-23 Timetable (TE and BE)",
    link: TEBEITPRORTimeTable202324SemICombined,
  },
  {
    name: "SPPU Insem Sem I Exam 2022-23 Timetable",
    link: INSEMSEM1202223,
  },
  { name: "For SPPU Updates : End Sem Exam time table weblink", link: "" },
];

export { examSchedule };
