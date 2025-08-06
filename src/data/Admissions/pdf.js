import getFilePath from "../../utils/getFilePath";
import {
  AdmissionSchedule2024,
  FeeStructureFY2024,
  MigrationChangeBranch2021,
  Prospectus2024,
  MEDSBrochure,
  AdmissionSOPMEDS,
  // JKStudentFeesStructureFY24_25,
} from "../../../public/files/Admissions/index";

export const pdf = {
  Genral_Info: getFilePath(Prospectus2024),
  Fee_Structure: {
    FS_25_2024: [
      {
        name: "Remittance of Fees FY: 2024-25 (Notice No 71/2024)",
        link: getFilePath(),
        shadow: "shadow-box_shadow",
      },
    ],
    FS_22May2023: [
      {
        name: "Fee Structure FY: 2024-25 (For all Years )",
        link: getFilePath(FeeStructureFY2024),
        shadow: "shadow-box_shadow",
      },
    ],
    // FS_FE24: [
    //   {
    //     name: "Fee Structure FY: 2024-25 For all Years for J&K Students",
    //     link: getFilePath(JKStudentFeesStructureFY24_25),
    //     shadow: "shadow-box_shadow",
    //   },
    // ],
  },
  Prospectus: {
    FS_22May2023: [
      {
        name: "Prospectus 2024-25",
        link: getFilePath(Prospectus2024),
        shadow: "shadow-box_shadow",
      },
    ],
  },
  Announcements: {
    FS_22May2023: [
      {
        name: "Revised Admission Schedule for Online Counseling (Updated on 19 Jul)",
        link: getFilePath(AdmissionSchedule2024),
        shadow: "shadow-box_shadow",
      },
    ],
  },
  Migration: {
    SOP_Sep2021: [
      {
        name: "SOP for Migration / Change of Branch Students of AIT ( SEP 2021).",
        link: getFilePath(MigrationChangeBranch2021),
        shadow: "shadow-box_shadow",
      },
    ],
  },
  AdmissionsME: {
    Brochure: [
      {
        name: "Brochure",
        link: getFilePath(MEDSBrochure),
        shadow: "shadow-box_shadow",
      },
    ],
    SOP: [
      {
        name: "Standard Operating Procedure - admission to ME (Data Science)",
        link: getFilePath(AdmissionSOPMEDS),
        shadow: "shadow-box_shadow",
      },
    ],
  },
};

export const link = {
  SOP: [
    {
      name: "SOP for Migration / Change of Branch Students of AIT ( SEP 2021).",
      link: "https://portal.vmedulife.com/public/admission/#/form/ait-pune/MTU2OQ==",
      shadow: "shadow-box_shadow",
    },
  ],
};
