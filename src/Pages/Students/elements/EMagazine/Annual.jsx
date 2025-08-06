import React from 'react';
import MagazineCard from '../../../../components/Cards/MagazineCard';
import { Archives, Archives1, Archives2, CurrentIssues } from '../../../../data/StudentData/EMagazineAnnualData';
const Annual = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Annual</h1>
          <h2 className='text-sub_heading text-h2 font-bold mb-4 '>Current Issues</h2>
           <div className='flex gap-8 flex-wrap justify-center sm:justify-normal'>
           <MagazineCard items={CurrentIssues}></MagazineCard>
           </div>
           <br />
           <h2 className='text-sub_heading text-h2 font-bold mb-4'>Archives</h2>
           <div className='flex gap-8 flex-wrap justify-center sm:justify-normal'>
           <MagazineCard items={Archives}></MagazineCard>
           <MagazineCard items={Archives1}></MagazineCard>
           </div>
        </div>
    );
};

export default Annual;
