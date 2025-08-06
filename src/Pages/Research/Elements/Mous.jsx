import React from "react";
import BulletCard from "../../../components/Cards/BulletCard";
import {
  CompMou,
  EntcMou,
  ItMou,
  MechMou,
  tableData,
  tableData1,
} from "../../../data/ResearchData/MoUData";
import MouTable from "../../../components/Tables/MouTable";
const Mous = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>MoUs</h1>
      <div>
        <p className='text-gray_color text-h3 font-medium'>
          MOUs Signed with well known Industries
        </p>
        <br />
        {/* <BulletCard
          items={EntcMou}
          heading='Electronics and Telecommunication'
          HeadingColor='text-sub_heading'></BulletCard> */}
          <h3 className='text-sub_heading text-h3 font-semibold '>
            Electronics And Telecommunication
          </h3>
          <MouTable data={tableData}/>
        {/* <BulletCard
          items={ItMou}
          heading='Information Technology'
          HeadingColor='text-sub_heading'></BulletCard> */}

          <h3 className='text-sub_heading text-h3 font-semibold '>
            Information Technology
          </h3>
          <MouTable data={tableData1}/>
        <BulletCard
          items={MechMou}
          heading='Mechanical Engineering'
          HeadingColor='text-sub_heading'></BulletCard>
        <BulletCard
          items={CompMou}
          heading='Computer Engineering'
          HeadingColor='text-sub_heading'></BulletCard>
      </div>
    </div>
  );
};

export default Mous;
