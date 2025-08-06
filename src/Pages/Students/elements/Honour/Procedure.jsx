import React from 'react'
import HeadingBullet from '../../../../components/HeadingBullet/HeadingBullet';
import { ProcedureData } from '../../../../data/StudentData/HonourProcedure';


const Procedure = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Procedure</h1>
          <HeadingBullet items={ProcedureData}></HeadingBullet>
        </div>
      );
}

export default Procedure
