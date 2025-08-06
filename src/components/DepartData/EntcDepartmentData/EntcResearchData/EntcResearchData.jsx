import {
  // Funded Projects
  DETC_Funded_prj_201516,
  DETC_Funded_Prj_201718,
  DETC_Funded_Prj_201819,
  DETC_Funded_Prj_201921,
  ETC_Funded_Prj_202122,
  ETC_Funded_Prj_202223,

  // MOUs
  DPLMMou,
  Anuraag_MohanMou,
  CMEMou,
  CopperCloudMou,
  lab_Mou,
  MacfosMou,
  VirtuallabCoepMou,

  // Patents
  ETC_Patent_201516,
  ETC_Patent_201617,
  ETC_Patent_201718,
  ETC_Patent_201819,
  ETC_Patent_201920,
  ETC_Patent_202021,
  ETC_Patent_202122,
  ETC_Patent_202223,

  // Publications
  ETC_Publication_201516,
  ETC_Publication_201617,
  ETC_Publication_201718,
  ETC_Publication_201819,
  ETC_Publication_201920,
  ETC_Publication_202021,
  ETC_Publication_202122,
  ETC_Publication_202223,
} from "../../../../../public/files/departments/Entc/R&D";

const EntcPublication = [
  { id: 1, name: "2022-2023", link: ETC_Publication_201516 },
  { id: 2, name: "2021-2022", link: ETC_Publication_201617 },
  { id: 3, name: "2020-2021", link: ETC_Publication_201718 },
  { id: 4, name: "2019-2020", link: ETC_Publication_201819 },
  { id: 5, name: "2018-2019", link: ETC_Publication_201920 },
  { id: 6, name: "2017-2018", link: ETC_Publication_202021 },
  { id: 7, name: "2016-2017", link: ETC_Publication_202122 },
  { id: 8, name: "2015-2016", link: ETC_Publication_202223 },
];

const EntcPatents = [
  { id: 1, name: "2022-2023", link: ETC_Patent_201516 },
  { id: 2, name: "2021-2022", link: ETC_Patent_201617 },
  { id: 3, name: "2020-2021", link: ETC_Patent_201718 },
  { id: 4, name: "2019-2020", link: ETC_Patent_201819 },
  { id: 5, name: "2018-2019", link: ETC_Patent_201920 },
  { id: 6, name: "2017-2018", link: ETC_Patent_202021 },
  { id: 7, name: "2016-2017", link: ETC_Patent_202122 },
  { id: 8, name: "2015-2016", link: ETC_Patent_202223 },
];

const FundedProject = [
  { id: 1, name: "2022-2023", link: ETC_Funded_Prj_202122 },
  { id: 2, name: "2021-2022", link: ETC_Funded_Prj_202223 },
  { id: 4, name: "2019-2020", link: DETC_Funded_Prj_201921 },
  { id: 5, name: "2018-2019", link: DETC_Funded_Prj_201819 },
  { id: 6, name: "2017-2018", link: DETC_Funded_Prj_201718 },
  { id: 7, name: "2015-2016", link: DETC_Funded_prj_201516 },
];

const Mou = [
  {
    id: 1,
    RowCol1: 1,
    RowCol2: "2023-24",
    RowCol3: "CopperCloud IOTech Pvt. Ltd.",
    RowCol4: "2021",
    RowCol5: "3 years",
    RowCol6: "MOU",
    link: CopperCloudMou,
  },
  {
    id: 2,
    RowCol1: 2,
    RowCol2: "2021-22",
    RowCol3: "Dr. Anuraag Mohan",
    RowCol4: "2021",
    RowCol5: "1 year",
    RowCol6: "MOU",
    link: Anuraag_MohanMou,
  },
  {
    id: 3,
    RowCol1: 3,
    RowCol2: "2020-21",
    RowCol3: "EV Lab Smt. Ahsa Suhas Gogate",
    RowCol4: "2021",
    RowCol5: "3 years",
    RowCol6: "MOU",
    link: lab_Mou,
  },
  {
    id: 4,
    RowCol1: 4,
    RowCol2: "2018-19",
    RowCol3: "Virtual Lab, COEP",
    RowCol4: "2015",
    RowCol5: "3 years",
    RowCol6: "MOU",
    link: VirtuallabCoepMou,
  },
  {
    id: 5,
    RowCol1: 5,
    RowCol2: "2018-19",
    RowCol3: "3D PLM Software Solutions Limited",
    RowCol4: "2016",
    RowCol5: "3 years",
    RowCol6: "MOU",
    link: DPLMMou,
  },
  {
    id: 6,
    RowCol1: 6,
    RowCol2: "2018-19",
    RowCol3: "College of Military Engineering",
    RowCol4: "2017",
    RowCol5: "4 years",
    RowCol6: "MOU",
    link: CMEMou,
  },
  {
    id: 7,
    RowCol1: 7,
    RowCol2: "2018-19",
    RowCol3: "Robu.In –MACFOS Pvt Ltd.",
    RowCol4: "2018",
    RowCol5: "4 years",
    RowCol6: "MOU",
    link: MacfosMou,
  },
];

export { EntcPublication, EntcPatents, FundedProject, Mou };
