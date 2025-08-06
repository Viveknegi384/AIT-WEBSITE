import getFilePath from "../../utils/getFilePath";

import {
  AcademicCalendar2018Sem1,
  AcademicCalendar2018Sem2Revised,
  AcademicCalendar2019,
  AcademicCalendar2020,
  AcademicCalendar2021,
  AcademicCalendar2022,
  AcademicCalendar2023,
  AcademicCalendar2024,
  AcademicCalendar202425,
} from "../../../public/files/Academics/index";

const academicCalender = [
  {
    id: 9,
    name: "AIT Academic Calendar 2024-25 (Sem I)",
    link: getFilePath(AcademicCalendar202425),
  },
  {
    id: 8,
    name: "AIT Academic Calendar 2023-24 (Sem II)",
    link: getFilePath(AcademicCalendar2024),
  },
  {
    id: 1,
    name: "AIT Academic Calendar 2023-24 (Sem I)",
    link: getFilePath(AcademicCalendar2023),
  },
  {
    id: 2,
    name: "AIT Academic Calendar 2022-23 (Sem I and II)",
    link: getFilePath(AcademicCalendar2022),
  },
  {
    id: 3,
    name: "AIT Academic Calendar 2021-22 (Sem I and II)",
    link: getFilePath(AcademicCalendar2021),
  },
  {
    id: 4,
    name: "AIT Academic Calendar 2020-21 (Sem I and II)",
    link: getFilePath(AcademicCalendar2020),
  },
  {
    id: 5,
    name: "AIT Academic Calendar 2019-20 (Sem I and II)",
    link: getFilePath(AcademicCalendar2019),
  },
  {
    id: 6,
    name: "AIT Academic Calendar 2018-19 (Sem I)",
    link: getFilePath(AcademicCalendar2018Sem1),
  },
  {
    id: 7,
    name: "AIT Academic Calendar 2018-19 (Sem II)",
    link: getFilePath(AcademicCalendar2018Sem2Revised),
  },
];

export { academicCalender };
