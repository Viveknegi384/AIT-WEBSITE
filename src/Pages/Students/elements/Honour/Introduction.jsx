import React from 'react'
import HeadingPara from '../../../../components/HeadingPara/HeadingPara';
import HeadingBullet from '../../../../components/HeadingBullet/HeadingBullet'
import { Intro, Tenets } from '../../../../data/StudentData/HonourData';



const Introduction = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Introduction</h1>
          <HeadingPara items={Intro}></HeadingPara>
        <HeadingBullet items={Tenets}></HeadingBullet>
        </div>
      );
}

export default Introduction
