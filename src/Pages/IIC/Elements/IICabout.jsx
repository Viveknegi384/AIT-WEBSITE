import React from 'react'
import { IICbrain, IICideas, IIClogo, IICobjectives } from '../../../assets/Images/Open/index'
import HeadingBullet from '../../../components/HeadingBullet/HeadingBullet'
import { IICdata } from '../../../data/IICData/IICaboutData'
const IICabout = () => {
  return (
    <div>
       <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>About</h1>
       <div className='flex gap-4 flex-wrap justify-center'>
          <img src={IICobjectives} alt="" className='w-[13rem] h-[12rem]'/>
          <img src={IICideas} alt="" className='w-[13rem] h-[12rem]' />
          <img src={IICbrain} alt="" className='w-[13rem] h-[12rem]'/>
          <img src={IIClogo} alt="" className='w-[13rem] h-[12rem]'/>
       </div>

       <HeadingBullet items={IICdata}></HeadingBullet>
    </div>
  )
}

export default IICabout