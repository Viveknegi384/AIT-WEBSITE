import { useEffect } from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import PhotoHeader from "../../components/Header/PhotoHeader";
import MultiLinkCard from "../../components/Cards/MultiLinkCard";
import { Heading } from "../../components/Defaults";
import { link, items } from "../../data/NIRF/data.js";

function NIRF() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <TopPhoto
        title='National Institute Ranking Framework'
        description={
          "Discover excellence at its peak – where education meets distinction"
        }
      />

      <div className='max-w-[1536px] m-auto'>
        <div className=' lg:mx-36  sm:gap-10 px-4 mt-24'>
          <Heading text='NATIONAL INSTITUTE RANKING FRAMEWORK (NIRF)' />
          <MultiLinkCard items={link} />
        </div>
      </div>
    </>
  );
}

export default NIRF;
