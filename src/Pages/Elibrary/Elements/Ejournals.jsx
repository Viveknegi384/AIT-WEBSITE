import React from 'react';
import BulletCard from "../../../components/Cards/BulletCard";
import { linksdata } from '../../../data/ElibraryData/EjournalsData';

const Ejournals = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>List of Free E-Journals</h1>
      <BulletCard items={linksdata} underlineItems={true} />
    </div>
  );
};

export default Ejournals;
