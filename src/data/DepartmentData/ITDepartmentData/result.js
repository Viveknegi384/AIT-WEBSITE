import { man, woman } from "../../../assets/Images/Open/index";
import {
  ITResult1,
  ITResult2,
} from "../../../assets/Images/Department_pic/ITImages";

const SE_results = [
  {
    id: 1,
    img: man,
    name: "ADITYA TIWARI",
    cgpa: "8.86 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "GAURAV DADWAL",
    cgpa: "8.50 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "LALIT CHAUDHARY",
    cgpa: "8.41 CGPA",
    rank: "Third",
  },
];

const TE_results = [
  {
    id: 1,
    img: woman,
    name: "SHIVANGI KOTNALA",
    cgpa: "9.64 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: woman,
    name: "KANCHAN DEV MALIK",
    cgpa: "9.52 CGPA",
    rank: "Second",
  },
  {
    id: 2,
    img: man,
    name: "RISHABH RAWAT",
    cgpa: "9.43 CGPA",
    rank: "Third",
  },
];
const BE_results = [
  {
    id: 1,
    img: woman,
    name: "SHAMBHAVI CHOUDHARY",
    cgpa: "9.58 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: woman,
    name: "SHIVANGI CHAUHAN",
    cgpa: "9.52 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "AJAY SINGH",
    cgpa: "9.47 CGPA",
    rank: "Third",
  },
];

export const IT_results = [
  { year: "SE", result: SE_results },
  { year: "TE", result: TE_results },
  { year: "BE", result: BE_results },
];

export const resultGraph = [ITResult1, ITResult2];
