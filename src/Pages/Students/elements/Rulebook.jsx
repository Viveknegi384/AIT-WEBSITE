import React from 'react'
import { RulebookData } from '../../../data/StudentData/RulebookData';
import PdfTable from '../../../components/Tables/pdftable';


const RuleBook = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>RuleBook</h1>
          <PdfTable items={RulebookData}></PdfTable>
        </div>
      );
}

export default RuleBook
