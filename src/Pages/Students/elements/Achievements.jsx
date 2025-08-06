import React from 'react'
import Col4TablewithLinks from '../../../components/Tables/Col4TablewithLinks';
import { Achieve, Col1, Col2 } from '../../../data/StudentData/AchievementsData';

const Achievements = () => {
    return (
        <div>
          <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Achievements</h1>
          <Col4TablewithLinks items={Achieve} col1={Col1} col2={Col2}></Col4TablewithLinks>
        </div>
      );
}

export default Achievements
