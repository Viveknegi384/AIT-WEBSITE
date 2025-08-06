import {
  AIT_MITU,
  AIT_3DPLM,
  AIT_CAD_CAM,
  AIT_IITB,
  Patent_2016_17,
  Patent_2017_18,
  Patent_2019_20,
  Patent_2021_22,
  Publication_2016_17,
  Publication_2017_18,
  Publication_2018_19,
  Publication_2019_20,
  Publication_2020_21,
  Publication_2021_22,
  Publication_2022_23,
  Publication_2023_24,
} from "../../../../../public/files/departments/Mech/R&D/index";

const research = [
  {
    id: 1,
    name: "2023-24",
    link: Publication_2023_24,
  },
  {
    id: 2,
    name: "2022-23",
    link: Publication_2022_23,
  },
  {
    id: 3,
    name: "2021-22",
    link: Publication_2021_22,
  },
  {
    id: 4,
    name: "2020-21",
    link: Publication_2020_21,
  },
  {
    id: 5,
    name: "2019-20",
    link: Publication_2019_20,
  },
  {
    id: 6,
    name: "2018-19",
    link: Publication_2018_19,
  },
  {
    id: 7,
    name: "2017-18",
    link: Publication_2017_18,
  },
  {
    id: 8,
    name: "2016-17",
    link: Publication_2016_17,
  },
];

const patents = [
  {
    id: 1,
    name: "2021-22",
    link: Patent_2021_22,
  },
  {
    id: 2,
    name: "2019-20",
    link: Patent_2019_20,
  },
  {
    id: 3,
    name: "2017-18",
    link: Patent_2017_18,
  },
  {
    id: 4,
    name: "2016-17",
    link: Patent_2016_17,
  },
];

const Mou = [
  {
    id: 1,
    RowCol1: 1,
    RowCol2: "2018-19",
    RowCol3: "3D PLM Software Solutions Limited",
    RowCol4: "Jul-16",
    RowCol5: "3 years, After 3 years renew automatically",
    RowCol6: "MoU",
    link: AIT_3DPLM,
  },
  {
    id: 2,
    RowCol1: 2,
    RowCol2: "2018-19",
    RowCol3: "CAD CAM GURU Solution Pvt Ltd",
    RowCol4: "Sep-17",
    RowCol5: "01 Year",
    RowCol6: "MoU",
    link: AIT_CAD_CAM,
  },
  {
    id: 3,
    RowCol1: 3,
    RowCol2: "2018-19",
    RowCol3: "Indian Institute of Technology Bombay",
    RowCol4: "Dec-17",
    RowCol5: "05 Years",
    RowCol6: "MoU",
    link: AIT_IITB,
  },
  {
    id: 4,
    RowCol1: 4,
    RowCol2: "2023-24",
    RowCol3: "MITU Skillologies Pune",
    RowCol4: "Apr-24",
    RowCol5: "01 Year",
    RowCol6: "MoU",
    link: AIT_MITU,
  },
];

export { research, patents, Mou };
