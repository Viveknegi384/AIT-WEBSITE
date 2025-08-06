import React from "react";
import { jd } from "../../../assets/Images/AboutUsImages/index";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import { DirectorProfile } from "../../../data/AboutAIT/DirectorCornerData";
const DirectorsCorner = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Director's Corner
      </h1>

      <div>
        <div className='flex gap-4 flex-wrap justify-center lg:justify-normal '>
          <div className='overflow-hidden h-32 w-32  rounded-full relative'>
            <img src={jd} alt='' className='w-32 absolute top-5 ' />
          </div>
          <div>
            <p className='text-2xl font-semibold mt-4'>Col MK Prasad (Retd)</p>
            <p className='text-heading text-sm font-medium py-1'>
              BE (Civil), ME (Str), PGDPM & HR, DBA (IIMA), DBC(CDAC)
            </p>
            <p className='text-gray_color text-sm font-medium'>Director, AIT</p>
          </div>
        </div>

        <HeadingPara items={DirectorProfile} />
        <br />
        <h2 className='text-h2 text-sub_heading font-bold'>
          ‘Onward to glory’, ‘Jai Hind’
        </h2>
      </div>
    </div>
  );
};

export default DirectorsCorner;
