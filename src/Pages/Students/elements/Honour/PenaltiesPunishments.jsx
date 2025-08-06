import React from 'react'
import HeadingBullet from '../../../../components/HeadingBullet/HeadingBullet';
import { penaltiesdata } from '../../../../data/StudentData/HonourPenaltiesData';

const PenaltiesPunishments = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Penalties & Punishments</h1>
          <HeadingBullet items={penaltiesdata}></HeadingBullet>
        </div>
      );
}

export default PenaltiesPunishments
