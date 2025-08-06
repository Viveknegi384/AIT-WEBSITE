import getFilePath from "../../utils/getFilePath";
import {
  FEInsemMarch2024,
  SEInsemMarch2024,
  TEInsemMarch2024,
  BEInsemMarch2024,
  MEENDSEMEXAMTT,
} from "../../../public/files/Academics/index";

const schedule1 = [
  {
    id: 1,
    name: "End Sem Examination NOV/Dec 2024 for M.E. Master Of Computer Engineering (Data Science)",
    link: getFilePath(MEENDSEMEXAMTT),
  },
  {
    id: 2,
    name: "Time Table of FE (2019 Course) Insem Exam (Credit System) (Sem-II)",
    link: getFilePath(FEInsemMarch2024),
  },
  {
    id: 3,
    name: "Time Table of SE Insem Exam (2019 pattern) for SE (Sem-II)",
    link: getFilePath(SEInsemMarch2024),
  },
  {
    id: 4,
    name: "Time Table of TE Insem Exam (2019 pattern) for TE (Sem-II)",
    link: getFilePath(TEInsemMarch2024),
  },
  {
    id: 5,
    name: "Time Table of BE Insem Exam (2019 pattern) for BE (Sem-II)",
    link: getFilePath(BEInsemMarch2024),
  },
];

const schedule2 = [
  {
    id: 1,
    name: "FE_Insem Exam_Sem I_OCT 2023",
    link: getFilePath(FEInsemMarch2024),
  },
  {
    id: 2,
    name: "SE Insem_ Sem I_ OCT 2023",
    link: getFilePath(SEInsemMarch2024),
  },
  {
    id: 3,
    name: "Insem Exam (2019 pattern) for BE (Sem-I)",
    link: getFilePath(BEInsemMarch2024),
  },
  {
    id: 4,
    name: "Insem Exam (2019 pattern) for TE (Sem-I)",
    link: getFilePath(TEInsemMarch2024),
  },
];

export { schedule1, schedule2 };
