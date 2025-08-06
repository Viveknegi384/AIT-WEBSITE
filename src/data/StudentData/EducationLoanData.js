// Importing from the index.js file
import {
  BankOfBarodaEducationLoan,
  DocumentsSBIEDULoanJul21,
  EdnLoanSchemeForSerPersAndWards2023,
  indianArmyEducationLoanScheme,
  InterestRateContactDetailsSBIEDULoanJul21,
  PNBEducationLoan,
  // sbiEducationLoanAug2022,
  SimplifiedEducationLoanApplication,
} from "../../../public/files/Students/scholarship/index";

const Col1 = "Education Loan";
const Col2 = "Details";

const LoanDetail = [
  {
    RowCol1:
      "Education Loan Scheme for Serving Pers/ Their Wards/ Dependents Sisters",
    RowCol2: "Application with Details (Updated on Aug 2023)",
    link: EdnLoanSchemeForSerPersAndWards2023,
  },
  {
    RowCol1: "Education Loan to student of AIT, SBI Scholar Loan Scheme",
    RowCol2: "Information",
    // link: sbiEducationLoanAug2022,
    link: "",
  },
  {
    RowCol1: "Simplified Format of Education Loan Application",
    RowCol2: "Application with Details",
    link: SimplifiedEducationLoanApplication,
  },
  {
    RowCol1: "Indian Army Education Loan Scheme",
    RowCol2: "Details",
    link: indianArmyEducationLoanScheme,
  },
  {
    RowCol1: "Bank of Baroda Education Loan",
    RowCol2: "Details",
    link: BankOfBarodaEducationLoan,
  },
  {
    RowCol1: "PNB Education Loan",
    RowCol2: "Details",
    link: PNBEducationLoan,
  },
  {
    RowCol1: "SBI Scholar Loan scheme",
    RowCol2: "Interest Rate and Details",
    link: InterestRateContactDetailsSBIEDULoanJul21,
  },
  {
    RowCol1: "SBI Scholar Loan scheme",
    RowCol2: "Documentation",
    link: DocumentsSBIEDULoanJul21,
  },
];

export { LoanDetail, Col1, Col2 };
