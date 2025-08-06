import ImportantLinksCards from "../../../components/Cards/ImportantLinksCards";
import {
  ariia,
  mandatory,
  naac,
  nba,
  nep,
  nirf,
} from "../../../assets/Images/Open";

function ImportantLinksSection() {
  const logos = [
    {
      src: "/mandatory/mandatory-information",
      link: ["Mandatory", "Information"],
      logo: mandatory,
    },
    {
      src: "/NIRF",
      link: ["National Institutional", "Ranking Framework"],
      logo: nirf,
    },
    {
      src: "/NBA/nba-status",
      link: ["National Board", "of Accreditation"],
      logo: nba,
    },
    {
      src: "/NAAC/iqac",
      link: ["National Assessment and", "Accreditation Council"],
      logo: naac,
    },
    {
      src: "/ARIIA",
      link: ["Atal Ranking of Institutions", "on Innovation Achievements"],
      logo: ariia,
    },
    {
      src: "/NEP",
      link: ["The National", "Education policy"],
      logo: nep,
    },
  ];

  return (
    <div className='mt-10 lg:mt-36 px-4 h-auto lg:h-[400px] max-w-[1536px] m-auto'>
      <h1 className='text-heading text-center font-bold text-3xl mb-10 sm:mb-6'>
        Important Links
      </h1>
      <div className='mt-10 lg:mt-20 flex justify-center flex-col md:flex-row items-center flex-wrap md:max-w-[820px] xl:max-w-[1536px] m-auto '>
        <ImportantLinksCards logo={logos} />
      </div>
    </div>
  );
}

export default ImportantLinksSection;
