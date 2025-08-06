import React from 'react'

import ColumnCards from '../../../components/Cards/ColumnCards';
import { BulletinBoardData } from '../../../data/StudentData/BulletinData';

const BulletinBoard = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Bulletin Board</h1>
          <div className="flex flex-wrap max-lg:flex-wrap">
             <ColumnCards data={BulletinBoardData} />
          </div>
        </div>
      );
}

export default BulletinBoard
