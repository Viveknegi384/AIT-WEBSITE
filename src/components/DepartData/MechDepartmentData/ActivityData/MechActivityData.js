import {
  Workshop2016,
  GuestLectures2017,
  GuestLectures2018,
  GL_19_20,
  GLWS_18_19,
  GuestLect2022_23,
  // GuestLectures2020_21,
  IndustrialVisits2016,
  IndustrialVisits2017,
  IndustrialVisits2018,
  IndustrialVisits2022_23,
  IndVisits_18_19,
  IndVisits_19_20,
  Workshop2018_19,
  Workshop2019_20,
  Workshop2020_21,
  Workshop2021_22,
  Workshop2022_23,
  Workshop2023_24,
} from "../../../../../public/files/departments/Mech/Activities/index";


const GuestLecture = [
  { id: 1, name: "2022-2023", link: GuestLect2022_23 },
  { id: 2, name: "2020-2021", link: "" },
  { id: 3, name: "2019-2020", link: GL_19_20 },
  { id: 4, name: "2018-2019", link: GLWS_18_19 },
  { id: 5, name: "2017-2018", link: GuestLectures2018 },
  { id: 6, name: "2016-2017", link: GuestLectures2017 },
  { id: 7, name: "2015-2016", link: Workshop2016 },
];

const IndustrialVisits = [
  { id: 1, name: "2022-2023", link: IndustrialVisits2022_23 },
  { id: 2, name: "2019-2020", link: IndVisits_19_20 },
  { id: 3, name: "2018-2019", link: IndVisits_18_19 },
  { id: 4, name: "2017-2018", link: IndustrialVisits2018 },
  { id: 5, name: "2016-2017", link: IndustrialVisits2017 },
  { id: 6, name: "2015-2016", link: IndustrialVisits2016 },
];

const Workshops = [
  { id: 1, name: "2023-2024", link: Workshop2023_24 },
  { id: 2, name: "2022-2023", link: Workshop2022_23 },
  { id: 3, name: "2021-2022", link: Workshop2021_22 },
  { id: 4, name: "2020-2021", link: Workshop2020_21 },
  { id: 5, name: "2019-2020", link: Workshop2019_20 },
  { id: 6, name: "2018-2019", link: Workshop2018_19 },
];

export { Workshops, IndustrialVisits, GuestLecture };
