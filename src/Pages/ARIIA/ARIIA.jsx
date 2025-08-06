import TopPhoto from "../../components/DepartData/topphoto";
import CardCert from "../../components/Cards/CardCert.jsx";
import Ariia23 from "../../data/ARIIA/ariia_certificate_2023.png";
import Ariia21 from "../../data/ARIIA/ariia21.jpg";
import { Heading } from "../../components/Defaults";
import { useEffect } from "react";

function ARIIA() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <TopPhoto
        title='ARIIA'
        description={`"Innovation begins with inspiration. Embrace your potential!"`}
      />

      <div className='max-w-[1536px] m-auto'>
        <div className='mx-36 mt-24'>
          <Heading text='ARIIA Reports' />
          <div className='flex gap-44 flex-wrap'>
            <CardCert
              text='ARIIA 2023: Application Data'
              image={Ariia23}
              desc='Certificate : NIRF for for Innovation(ARIIA Ranking for AY 2020-21, 2021-22'
            />
            <CardCert
              text='Certificate : ARIIA 2021'
              image={Ariia21}
              desc='Certificate : ARIIA 2021'
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ARIIA;
