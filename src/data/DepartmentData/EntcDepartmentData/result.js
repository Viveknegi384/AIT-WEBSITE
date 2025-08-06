import { man, woman } from "../../../assets/Images/Open/index";

import {
  EntcResult1,
  EntcResult2,
} from "../../../assets/Images/Department_pic/EntcImages/index";

const SE_results = [
  {
    id: 1,
    img: man,
    name: "Anurag Singh",
    cgpa: "10 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "	Yasharth Atharv Anand",
    cgpa: "9.41 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "Ankit Prasad",
    cgpa: "9.23 CGPA",
    rank: "Third",
  },
];

const TE_results = [
  {
    id: 1,
    img: man,
    name: "	Shashank Kumar",
    cgpa: "9.62 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "	Tushar Sharma",
    cgpa: "9.52 CGPA",
    rank: "Second",
  },
  {
    id: 2,
    img: man,
    name: "Anurag Kumar Tiwari",
    cgpa: "9.52 CGPA",
    rank: "Third",
  },
];
const BE_results = [
  {
    id: 1,
    img: woman,
    name: "Beauty Kumari",
    cgpa: "9.70 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "Ritik Kumar",
    cgpa: "9.40 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "Sanika Nitin Patne",
    cgpa: "9.40 CGPA",
    rank: "Third",
  },
];

export const ENTC_results = [
  { year: "SE", result: SE_results },
  { year: "TE", result: TE_results },
  { year: "BE", result: BE_results },
];

export const resultGraph = [EntcResult1, EntcResult2];
