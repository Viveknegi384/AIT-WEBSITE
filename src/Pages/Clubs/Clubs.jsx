import React from "react";
import PhotoHeader from "../../components/Header/PhotoHeader";
import TopPhoto from "../../components/DepartData/topphoto";
import { header } from "./Elements/ClubsData";
import ClubCard from "./Elements/ClubCard";
function Clubs() {
  return (
    <>
      {/* <TopHeader/> */}
      <TopPhoto
        title='CLUBS'
        description={`"Clubs provide students with vital opportunities for socialization, skill development, leadership experience, networking, etc."`}></TopPhoto>
      <div className='max-w-[1536px] m-auto'>
        <PhotoHeader
          title='Aim of the Clubs'
          items={header}
          image='/aitmain.jpg'
        />
        <div className='mt-[8%] flex flex-wrap justify-center'>
          <ClubCard></ClubCard>
        </div>
      </div>
    </>
  );
}

export default Clubs;
