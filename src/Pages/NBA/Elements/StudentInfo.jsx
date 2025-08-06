import React from "react";
import { Heading } from "../../../components/Defaults";
import MultiplePdfCard from "../../../components/Cards/MultiplePdfCard";
import { ASGE, COMP, ENTC, IT, MECH } from "../../../data/NBA/StudentInfoData";

const StudentInfo = () => {
  return (
    <div>
      <Heading text='Student Info' />

      <MultiplePdfCard
        items={ASGE}
        heading='Applied Science of General Engineering (First Year)'
        HeadingColor='text-gray_color'></MultiplePdfCard>

      <MultiplePdfCard
        items={IT}
        heading='Electronics and Telecommunication Engineering'
        HeadingColor='text-gray_color'></MultiplePdfCard>

      <MultiplePdfCard
        items={ENTC}
        heading='Mechanical Engineering'
        HeadingColor='text-gray_color'></MultiplePdfCard>

      <MultiplePdfCard
        items={MECH}
        heading='Computer Engineering'
        HeadingColor='text-gray_color'></MultiplePdfCard>

      <MultiplePdfCard
        items={COMP}
        heading='Information Technology'
        HeadingColor='text-gray_color'></MultiplePdfCard>
    </div>
  );
};

export default StudentInfo;
