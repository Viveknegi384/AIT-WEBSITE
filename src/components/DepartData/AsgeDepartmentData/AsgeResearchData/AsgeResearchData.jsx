import {
  Publication201617,
  Publication201718ASGE,
  Publication201819ASGE,
  Publication201920ASGE,
  Patent201920,
  Patent202021,
  Patent202122,
  Publication202122,
  Publications202021,
  Publications202223,
} from "../../../../../public/files/departments/ASGE/R&D/index";

const Publication = [
  { id: 1, name: "2022-2023", link: Publications202223 },
  { id: 2, name: "2021-2022", link: Publication202122 },
  { id: 3, name: "2020-2021", link: Publications202021 },
  { id: 4, name: "2019-2020", link: Publication201920ASGE },
  { id: 5, name: "2018-2019", link: Publication201819ASGE },
  { id: 6, name: "2017-2018", link: Publication201718ASGE },
  { id: 7, name: "2016-2017", link: Publication201617 },
];

const Patents = [
  { id: 1, name: "2021-2022", link: Patent202122 },
  { id: 2, name: "2020-2021", link: Patent202021 },
  { id: 3, name: "2019-2020", link: Patent201920 },
];

export { Publication, Patents };
