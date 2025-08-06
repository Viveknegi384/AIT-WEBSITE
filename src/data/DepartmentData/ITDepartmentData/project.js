import {
  BE2015_16,
  BE2016_17,
  BE2017_18,
  BE2018_19,
  BE2019_20,
  BE2020_21,
  BE2021_22,
  BE2022_23,
  BE2023_24,
  DBMSSE2022_23,
  PBLSE2021_22,
  TE2018_19,
  TE2019_20,
  TE2020_21,
  TE2021_22,
  TE2023_24,
} from "../../../../public/files/departments/IT/Projects/index";

const BEProjects = [
  { id: 1, name: "2023-2024", link: BE2023_24 },
  { id: 2, name: "2022-2023", link: BE2022_23 },
  { id: 3, name: "2021-2022", link: BE2021_22 },
  { id: 4, name: "2020-2021", link: BE2020_21 },
  { id: 5, name: "2019-2020", link: BE2019_20 },
  { id: 6, name: "2018-2019", link: BE2018_19 },
  { id: 7, name: "2017-2018", link: BE2017_18 },
  { id: 8, name: "2016-2017", link: BE2016_17 },
  { id: 9, name: "2015-2016", link: BE2015_16 },
];

const MiniProjects = [
  { id: 1, name: "2023-2024", link: TE2023_24 },
  { id: 2, name: "2021-2022", link: TE2021_22 },
  { id: 3, name: "2020-2021", link: TE2020_21 },
  { id: 4, name: "2019-2020", link: TE2019_20 },
  { id: 5, name: "2018-2019", link: TE2018_19 },
];

const MiniProjectsSE = [
  { id: 1, name: "2022-2023", link: DBMSSE2022_23 },
  { id: 2, name: "2021-2022", link: PBLSE2021_22 },
];

export { BEProjects, MiniProjects, MiniProjectsSE };
