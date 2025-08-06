import {
  FundedFDP2020_21,
  ResearchFunding2015_16,
  ResearchFunding2018_19,
  ResearchFunding2021_22,
  Mou202223,
  MouApr2021,
  MouAug2020,
  MouAug2023,
  MouDec2021,
  MouNov2018,
  MouNov2021,
  MouOct2020,
  OngoingResearchMay21,
  PatentComp2019_20,
  PatentComp2020_21,
  PatentComp2021_22,
  PatentComp2022_23,
  FacultyPub2015_16,
  FacultyPub2016_17,
  FacultyPub2017_18,
  FacultyPub2018_19,
  FacultyPub2019_20,
  FacultyPub2020_21,
  FacultyPub2021_22,
  FacultyPub2022_23,
  StudentPub2015_16,
  StudentPub2016_17,
  StudentPub2017_18,
  StudentPub2018_19,
  StudentPub2019_20,
  StudentPub2020_21,
} from "../../../../public/files/departments/Comp/R&D/index";

const PaperByStudent = [
  {
    id: 1,
    name: "2020-2021",
    link: StudentPub2020_21,
  },
  {
    id: 2,
    name: "2019-2020",
    link: StudentPub2019_20,
  },
  {
    id: 3,
    name: "2018-2019",
    link: StudentPub2018_19,
  },
  {
    id: 4,
    name: "2017-2018",
    link: StudentPub2017_18,
  },
  {
    id: 5,
    name: "2016-2017",
    link: StudentPub2016_17,
  },
  {
    id: 6,
    name: "2015-2016",
    link: StudentPub2015_16,
  },
];

const PaperByFaculty = [
  {
    id: 1,
    name: "2022-2023",
    link: FacultyPub2022_23,
  },
  {
    id: 2,
    name: "2021-2022",
    link: FacultyPub2021_22,
  },
  {
    id: 3,
    name: "2020-2021",
    link: FacultyPub2020_21,
  },
  {
    id: 4,
    name: "2019-2020",
    link: FacultyPub2019_20,
  },
  {
    id: 5,
    name: "2018-2019",
    link: FacultyPub2018_19,
  },
  {
    id: 6,
    name: "2017-2018",
    link: FacultyPub2017_18,
  },
  {
    id: 7,
    name: "2016-2017",
    link: FacultyPub2016_17,
  },
  {
    id: 8,
    name: "2015-2016",
    link: FacultyPub2015_16,
  },
];

const Patents = [
  {
    id: 1,
    name: "2022-2023",
    link: PatentComp2022_23,
  },
  {
    id: 2,
    name: "2021-2022",
    link: PatentComp2021_22,
  },
  {
    id: 3,
    name: "2020-2021",
    link: PatentComp2020_21,
  },
  {
    id: 4,
    name: "2019-2020",
    link: PatentComp2019_20,
  },
];

const Grants = [
  {
    id: 1,
    name: "2021-2022",
    link: ResearchFunding2021_22,
  },
  {
    id: 2,
    name: "2020-2021",
    link: FundedFDP2020_21,
  },
  {
    id: 3,
    name: "2018-2019",
    link: ResearchFunding2018_19,
  },
  {
    id: 4,
    name: "2015-2016",
    link: ResearchFunding2015_16,
  },
];

const OngoingResearch = [
  {
    id: 1,
    name: 2021,
    link: OngoingResearchMay21,
  },
];

const summary = [
  { id: 1, RowCol1: "2022-23", RowCol2: 0, RowCol3: 5, RowCol4: 17 },
  { id: 2, RowCol1: "2021-22", RowCol2: 2, RowCol3: 1, RowCol4: 2 },
  { id: 3, RowCol1: "2020-21", RowCol2: 1, RowCol3: 5, RowCol4: 23 },
  { id: 4, RowCol1: "2019-20", RowCol2: 1, RowCol3: 6, RowCol4: 8 },
  { id: 5, RowCol1: "2018-19", RowCol2: 0, RowCol3: 2, RowCol4: 4 },
  { id: 6, RowCol1: "2017-18", RowCol2: 0, RowCol3: 7, RowCol4: 4 },
  { id: 7, RowCol1: "2016-17", RowCol2: 0, RowCol3: 5, RowCol4: 4 },
  { id: 8, RowCol1: "2015-16", RowCol2: 4, RowCol3: 9, RowCol4: 36 },
];

const mou = [
  {
    id: 1,
    RowCol1: 1,
    RowCol2: "2018-19",
    RowCol3:
      "Microsoft MSDN volume license for Academic school college agreement.",
    RowCol4: "Nov-2018",
    RowCol5: "03 Year",
    RowCol6: "MoU",
    link: MouNov2018,
  },
  {
    id: 2,
    RowCol1: 2,
    RowCol2: "2020-21",
    RowCol3: "A. Critical AI Private Limited",
    RowCol4: "Oct-2020",
    RowCol5: "01 Year",
    RowCol6: "MoU",
    link: MouOct2020,
  },
  {
    id: 3,
    RowCol2: "2020-21",
    RowCol3: "B. CopperCloud",
    RowCol4: "Apr-2021",
    RowCol5: "03 Year",
    RowCol6: "MoU",
    link: MouApr2021,
  },
  {
    id: 4,
    RowCol2: "2020-21",
    RowCol3: "C. SoftTech Data Security",
    RowCol4: "Aug-2020",
    RowCol5: "05 Year",
    RowCol6: "MoU",
    link: MouAug2020,
  },
  {
    id: 5,
    RowCol1: 3,
    RowCol2: "2021-22",
    RowCol3: "A. Forty.Iwo4z Technology Innovations Pvt. Ltd.",
    RowCol4: "Nov-2021",
    RowCol5: "03 Year",
    RowCol6: "MoU",
    link: MouNov2021,
  },
  {
    id: 6,
    RowCol2: "2021-22",
    RowCol3:
      "B. Microsoft MSDN volume license for Academic school college agreement.",
    RowCol4: "Dec-2021",
    RowCol5: "03 Year",
    RowCol6: "MoU",
    link: MouDec2021,
  },
  {
    id: 7,
    RowCol1: 4,
    RowCol2: "2022-23",
    RowCol3: "eSec Forte Technologies Pvt Ltd",
    RowCol4: "Oct-2022",
    RowCol5: "05 Year",
    RowCol6: "MoU",
    link: Mou202223,
  },
  {
    id: 8,
    RowCol1: 5,
    RowCol2: "2023-24",
    RowCol3: "CyberPeace Council",
    RowCol4: "Aug-2023",
    RowCol5: "03 Year",
    RowCol6: "MoU",
    link: MouAug2023,
  },
];

export {
  PaperByStudent,
  PaperByFaculty,
  Patents,
  Grants,
  OngoingResearch,
  summary,
  mou,
};
