import React from 'react'
import TwoColumnPdf from '../../../../components/Tables/TwoColumnPdf';
import { Col1, Col2, LoanDetail } from '../../../../data/StudentData/EducationLoanData';


const EducationLoan = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Education Loan</h1>
          <TwoColumnPdf items={LoanDetail}  Col1={Col1} Col2={Col2}></TwoColumnPdf>
        </div>
      );
}

export default EducationLoan
