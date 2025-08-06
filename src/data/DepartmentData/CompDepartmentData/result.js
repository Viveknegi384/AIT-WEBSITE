import { man, woman } from "../../../assets/Images/Open/index";

import {
  CompResult1,
  CompResult2,
} from "../../../assets/Images/Department_pic/CompImages";

const SE_results = [
  {
    id: 1,
    img: man,
    name: "Avadhesh Yadav",
    cgpa: "9.05 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: woman,
    name: "Khushi Shah",
    cgpa: "8.84 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "Shreyas Joshi",
    cgpa: "8.64 CGPA",
    rank: "Third",
  },
];

const TE_results = [
  {
    id: 1,
    img: man,
    name: "Ayush Kumar Tiwari",
    cgpa: "9.50 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "Manish Yadav",
    cgpa: "9.50 CGPA",
    rank: "Second",
  },
  {
    id: 2,
    img: man,
    name: "Sahil Aktar Shaikh",
    cgpa: "9.36 CGPA",
    rank: "Third",
  },
];
const BE_results = [
  {
    id: 1,
    img: man,
    name: "Sumeet Kumar",
    cgpa: "9.74 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "Nikhil",
    cgpa: "9.71 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: woman,
    name: "Anchal Chambyal",
    cgpa: "9.68 CGPA",
    rank: "Third",
  },
];

export const COMP_results = [
  { year: "SE", result: SE_results },
  { year: "TE", result: TE_results },
  { year: "BE", result: BE_results },
];

export const resultGraph = [CompResult1, CompResult2];
