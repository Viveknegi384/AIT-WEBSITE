import {
  cyberLetter,
  securityInstructions,
  cprgrComplaints,
  otherCyberCrime,
} from "../../../public/files/Cybercrimeawareness/index";

const CyberAlert = [
  {
    id: 1,
    name: "Cyber Alert 1",
    link: cyberLetter,
  },
];

const Instruction = [
  {
    id: 1,
    name: "General Instructions For IT Security Awareness",
    link: securityInstructions,
  },
];

const Citizen = [
  {
    id: 1,
    name: "User Manual For Reporting Cyber Crime Against Women And Children (Cp/Rgr)",
    link: cprgrComplaints,
  },
  {
    id: 2,
    name: "User Manual For Reporting Cyber Crimes (Except Child Pornography, Rape/Gang Rape And Obscene Content Related Cybercrimes)",
    link: otherCyberCrime,
  },
];

export { CyberAlert, Instruction, Citizen };
