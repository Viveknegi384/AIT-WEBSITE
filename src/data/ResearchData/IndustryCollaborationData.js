import {
  RecordInternship201617,
  RecordInternship201718,
  RecordInternship201819,
  RecordInternship201920,
  RecordInternship202021,
  ETCIndustrialVisits1516,
  ETCIndustrialVisits1617,
  ETCIndustrialVisits1718,
  ETCIndustrialVisits1819,
  ETCInternships1516,
  ETCInternships1617,
  ETCInternships1718,
  ETCInternships1819,
  ITIndustrialVisits201617,
  ITIndustrialVisits201920,
  ITInternship201617,
  ITInternship201718,
  ITInternship201819,
  ITInternship202021,
  ITInternship202122,
  ITInternship202223,
  ITInternshipTEIT202122,
  ITInternships201920,
  MechIndustrialVisits2016,
  MechIndustrialVisits2017,
  MechIndustrialVisits2018,
  MechIndustrialVisits1819,
  MechIndustrialVisits1920,
  MechInternship1819,
  MechInternship1617,
  MechInternship1718,
  MechInternship201920,
  MechInternship202021,
} from "../../../public/files/Research/Industry-collaboration/index";

const Col1 = "Sr no.";
const Col2 = "Name of Faculty";
const Col3 = "Name of Industry";
const Data = [
  {
    RowCol1: 1,
    RowCol2: "Dr (Mrs) Sangeeta Jadhav",
    RowCol3: "Movate (formally CSS corp)",
  },
  { RowCol1: 2, RowCol2: "Mr D G Auradkar", RowCol3: "Coppercloud IOTech" },
  {
    RowCol1: 3,
    RowCol2: "Dr. Rahul Desai",
    RowCol3: "Bharat Forge & Cybage Ltd",
  },
  { RowCol1: 4, RowCol2: "Ms. Vaishali Ingale", RowCol3: "AVI Birds" },
  { RowCol1: 5, RowCol2: "Dr. Ashwini Sapkal", RowCol3: "Reliance JIO" },
  {
    RowCol1: 6,
    RowCol2: "Ms. Geeta Patil",
    RowCol3: "Principal Global Services, Pvt. Ltd, Pune",
  },
  {
    RowCol1: 7,
    RowCol2: "Dr. Gajanan Walunjkar",
    RowCol3: "KasNet Technologies Pvt Ltd",
  },
  { RowCol1: 8, RowCol2: "Mr. Sandeep Samleti", RowCol3: "Accenture" },
  {
    RowCol1: 9,
    RowCol2: "Mr. Yuvraj Gholap",
    RowCol3: "iBrain Decison Software",
  },
  {
    RowCol1: 10,
    RowCol2: "Dr. Rupali Bagate",
    RowCol3: "Projak infotech Pvt Ltd",
  },
  { RowCol1: 11, RowCol2: "Dr. Dipika Birari", RowCol3: "Wipro Pvt. Ltd" },
  { RowCol1: 12, RowCol2: "Ms. Priyanka Sangle", RowCol3: "Barclays" },
  {
    RowCol1: 13,
    RowCol2: "Ms. Anjali Hudedamani",
    RowCol3: "IoGenies Solutions LLP",
  },
];
const ItIndustrial = [
  { id: 1, name: "2019-2020", link: ITIndustrialVisits201920 },
  { id: 2, name: "2016-2017", link: ITIndustrialVisits201617 },
];

const ItInternship = [
  { id: 1, name: "2022-23", link: ITInternship202223 },
  { id: 2, name: "2021-2022", link: ITInternship202122 },
  { id: 3, name: "Internship TE IT 202  1-22", link: ITInternshipTEIT202122 },
  { id: 4, name: "2020-21", link: ITInternship202021 },
  { id: 5, name: "2019-2020", link: ITInternships201920 },
  { id: 6, name: "2018-2019", link: ITInternship201819 },
  { id: 7, name: "2017-2018", link: ITInternship201718 },
  { id: 8, name: "2016-2017", link: ITInternship201617 },
];

const CompInternship = [
  { id: 1, name: "2020-2021", link: RecordInternship202021 },
  { id: 2, name: "2019-2020", link: RecordInternship201920 },
  { id: 3, name: "2018-2019", link: RecordInternship201819 },
  { id: 4, name: "2017-2018", link: RecordInternship201718 },
  { id: 5, name: "2016-2017", link: RecordInternship201617 },
];

const MechIndustrial = [
  { id: 1, name: "2019-2020", link: MechIndustrialVisits1920 },
  { id: 2, name: "2018-2019", link: MechIndustrialVisits1819 },
  { id: 3, name: "2017-2018", link: MechIndustrialVisits2018 },
  { id: 4, name: "2016-2017", link: MechIndustrialVisits2017 },
  { id: 5, name: "2015-2016", link: MechIndustrialVisits2016 },
];

const MechInternship = [
  { id: 1, name: "2020-2021", link: MechInternship202021 },
  { id: 2, name: "2019-2020", link: MechInternship201920 },
  { id: 3, name: "2018-2019", link: MechInternship1819 },
  { id: 4, name: "2017-2018", link: MechInternship1718 },
  { id: 5, name: "2016-2017", link: MechInternship1617 },
];

const EntcIndustrial = [
  { id: 1, name: "2018-2019", link: ETCIndustrialVisits1819 },
  { id: 2, name: "2017-2018", link: ETCIndustrialVisits1718 },
  { id: 3, name: "2016-2017", link: ETCIndustrialVisits1617 },
  { id: 4, name: "2015-2016", link: ETCIndustrialVisits1516 },
];

const EntcInternship = [
  { id: 1, name: "2018-2019", link: ETCInternships1819 },
  { id: 2, name: "2017-2018", link: ETCInternships1718 },
  { id: 3, name: "2016-2017", link: ETCInternships1617 },
  { id: 4, name: "2015-2016", link: ETCInternships1516 },
];

const EntcData = [
  { id: 1, name: "Product Innovation Lab by 3DPLM" },
  { id: 2, name: "Innovation and Development Center by Robu.in" },
  { id: 3, name: "Aeron Systems, Pune support for projects and internships." },
  {
    id: 4,
    name: "Linkage with Phytec, Gill Instruments, Edutech for workshops, Lab development etc.",
  },
];

export {
  Col1,
  Col2,
  Col3,
  Data,
  ItIndustrial,
  ItInternship,
  CompInternship,
  MechIndustrial,
  MechInternship,
  EntcIndustrial,
  EntcInternship,
  EntcData,
};
