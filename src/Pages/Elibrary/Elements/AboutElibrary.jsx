import React from 'react';
import { Librarybooks, ReadingHall, LibraryEroom } from "../../../assets/Images/AboutUsImages/index";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import { AboutData, LibraryInfo, LibraryTimings, ServiceByLib, LibraryFeatures, Membership, Staff, Student } from '../../../data/ElibraryData/AboutLibraryData';
import BulletCard from "../../../components/Cards/BulletCard";

const AboutElibrary = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>About Library</h1>
      <div className='flex gap-4 flex-wrap justify-center'>
        <img src={Librarybooks} alt="" className='w-[18rem] h-auto rounded-xl'/>
        <img src={ReadingHall} alt="" className='w-[18rem] h-auto rounded-xl'/>
        <img src={LibraryEroom} alt="" className='w-[18rem] h-auto rounded-xl' />
      </div>

      <HeadingPara items={AboutData} />
      <br />
      <div className='flex flex-wrap  justify-evenly'>
        <BulletCard items={LibraryInfo} heading='Library:' HeadingColor='text-sub_heading' />
        <BulletCard items={LibraryTimings} heading='Library Timings:' HeadingColor='text-sub_heading' />
      </div>
      
      <BulletCard items={ServiceByLib} heading='Services Provided by Library' HeadingColor='text-sub_heading' />
      <div className='flex flex-wrap justify-evenly '>
        <BulletCard items={LibraryFeatures} heading='Library Automation Features' HeadingColor='text-sub_heading' />
        <BulletCard items={Membership} heading='Membership of Other Libraries' HeadingColor='text-sub_heading' />
      </div>

      <h2 className='text-gray_color text-h2 font-bold mt-0'>Book issue policy</h2>
      <br />
      <div className='flex flex-wrap justify-evenly'>
        <BulletCard items={Staff} heading='For Staff:' HeadingColor='text-sub_heading' />
        <BulletCard items={Student} heading='For Students:' HeadingColor='text-sub_heading' />
      </div>
    </div>
  );
}

export default AboutElibrary;
