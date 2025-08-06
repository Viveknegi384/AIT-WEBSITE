import { useEffect } from "react";
import TopPhoto from "../../components/DepartData/topphoto";
import PhotoHeader from "../../components/Header/PhotoHeader";
import MultiLinkCard from "../../components/Cards/MultiLinkCard";
import { Heading } from "../../components/Defaults";
import { link, items } from "../../data/NEP/data.js";

function NEP() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <TopPhoto
        title='National Education Policy'
        description={
          "Shaping Minds, Empowering Futures - Where Every Brushstroke of Knowledge Paints a Brighter Tomorrow"
        }
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='lg:mx-36  sm:gap-10 px-4 mt-24'>
          <Heading text='National Education Policy (NEP)' />
          <MultiLinkCard items={link} />
        </div>
      </div>
    </>
  );
}

export default NEP;
