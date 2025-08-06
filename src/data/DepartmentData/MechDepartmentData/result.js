import { man, woman } from "../../../assets/Images/Open/index";
import {
  MechResult1,
  MechResult2,
} from "../../../assets/Images/Department_pic/MechImages/index";

const SE_results = [
  {
    id: 1,
    img: woman,
    name: "Isha Rana",
    cgpa: "7.95",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "Anil Singh Tomar",
    cgpa: "7.75 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "Vikash Kumar",
    cgpa: "7.57 CGPA",
    rank: "Third",
  },
];

const TE_results = [
  {
    id: 1,
    img: woman,
    name: "Deeksha Singh",
    cgpa: "9.57 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: man,
    name: "Harsha Poonia",
    cgpa: "9.45 CGPA",
    rank: "Second",
  },
  {
    id: 2,
    img: man,
    name: "Aditya Patel",
    cgpa: "9.10 CGPA",
    rank: "Third",
  },
];
const BE_results = [
  {
    id: 1,
    img: man,
    name: "Arindam Dey",
    cgpa: "9.31 CGPA",
    rank: "First",
  },
  {
    id: 2,
    img: woman,
    name: "Vedangi Pathak",
    cgpa: "8.91 CGPA",
    rank: "Second",
  },
  {
    id: 3,
    img: man,
    name: "Prakash",
    cgpa: "8.90 CGPA",
    rank: "Third",
  },
];

export const MECH_results = [
  { year: "SE", result: SE_results },
  { year: "TE", result: TE_results },
  { year: "BE", result: BE_results },
];

export const resultGraph = [MechResult1, MechResult2];
