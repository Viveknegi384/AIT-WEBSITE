import React from 'react'

import PdfTable from '../../../../components/Tables/pdftable';
import {CsiChapter, IeeeBranch, Plmlab, iicWebsite} from '../../../../data/StudentData/MajorChapters';

const MajorChapter = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Major Chapter</h1>
          
          <div>
            <h3 className='text-sub_heading text-h2 font-bold py-3'>
            IEEE Student Branch
            </h3>

            <PdfTable items={IeeeBranch}></PdfTable>
          </div>

          <div>
            <h3 className='text-sub_heading text-h2 font-bold py-3'>
            CSI Institute Membership
            </h3>

            <PdfTable items={CsiChapter}></PdfTable>
          </div>

          <div>
            <h3 className='text-sub_heading text-h2 font-bold py-3'>
            3D PLM LAB & RSI
            </h3>

            <PdfTable items={Plmlab}></PdfTable>
          </div>

          <div>
            <h3 className='text-sub_heading text-h2 font-bold py-3'>
            Institute Innovation Council
            </h3>

            <PdfTable items={iicWebsite}></PdfTable>
          </div>

        </div>
      );
}

export default MajorChapter
