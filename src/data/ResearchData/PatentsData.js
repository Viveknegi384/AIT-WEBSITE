import {
  PatentAsge201920,
  PatentAsge202021,
  PatentAsge202122,
  PatentComp201920,
  PatentComp202021,
  // PatentComp202122,
  PatentComp202223,
  ETC_Patent_201516,
  ETC_Patent_201617,
  ETC_Patent_201718,
  ETC_Patent_201819,
  ETC_Patent_201920,
  ETC_Patent_202021,
  ETC_Patent_202122,
  COPYRIGHTS_201819,
  COPYRIGHTS_201920,
  COPYRIGHTS_202122,
  COPYRIGHTS_202223,
  PatentMech201617,
  PatentMech201718,
  PatentMech201920,
  PatentMech202122,
} from "../../../public/files/Research/Patents/index";

const EntcPatent = [
  {
    id: 1,
    name: "2021-2022",
    link: ETC_Patent_202122,
  },
  {
    id: 2,
    name: "2020-2021",
    link: ETC_Patent_202021,
  },
  {
    id: 3,
    name: "2019-2020",
    link: ETC_Patent_201920,
  },
  {
    id: 4,
    name: "2018-2019",
    link: ETC_Patent_201819,
  },
  {
    id: 5,
    name: "2017-2018",
    link: ETC_Patent_201718,
  },
  {
    id: 6,
    name: "2016-2017",
    link: ETC_Patent_201617,
  },
  {
    id: 7,
    name: "2015-2016",
    link: ETC_Patent_201516,
  },
];

const ItPatent = [
  {
    id: 1,
    name: "2022-2023",
    link: COPYRIGHTS_202223,
  },
  {
    id: 2,
    name: "2021-2022",
    link: COPYRIGHTS_202122,
  },
  {
    id: 3,
    name: "2019-2020",
    link: COPYRIGHTS_201920,
  },
  {
    id: 4,
    name: "2018-2019",
    link: COPYRIGHTS_201819,
  },
];

const MechPatent = [
  {
    id: 1,
    name: "2021-2022",
    link: PatentMech202122,
  },
  {
    id: 2,
    name: "2019-2020",
    link: PatentMech201920,
  },
  {
    id: 3,
    name: "2017-2018",
    link: PatentMech201718,
  },
  {
    id: 4,
    name: "2016-2017",
    link: PatentMech201617,
  },
];

const CompPatent = [
  {
    id: 1,
    name: "2022-23",
    link: PatentComp202223,
  },
  {
    id: 2,
    name: "2021-22",
    link: "",
  },
  {
    id: 3,
    name: "2020-21",
    link: PatentComp202021,
  },
  {
    id: 4,
    name: "2019-20",
    link: PatentComp201920,
  },
];

const AsgePatents = [
  {
    id: 1,
    name: "2021-2022",
    link: PatentAsge202122,
  },
  {
    id: 2,
    name: "2020-2021",
    link: PatentAsge202021,
  },
  {
    id: 3,
    name: "2019-2020",
    link: PatentAsge201920,
  },
];

export { EntcPatent, ItPatent, MechPatent, CompPatent, AsgePatents };
