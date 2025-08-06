import React from 'react'
import HeadingBullet from '../../../../components/HeadingBullet/HeadingBullet';
import { policies } from '../../../../data/StudentData/HonourpoliciesData';

const Policies = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Policies</h1>
          <HeadingBullet items={policies}></HeadingBullet>
        </div>
      );
}

export default Policies
