import ImportantLinksCards from "../../../components/Cards/ImportantLinksCards";
import {
  Elms,
  Emagazine,
  Email,
  erp,
  Elibrary,
} from "../../../assets/Images/QuickLinksIcon";

function QuickLinks() {
  const logo = [
    {
      src: "https://erp.aitpune.edu.in:8006/",
      link: "ERP",
      logo: `${erp}`,
    },
    {
      src: "https://moodle.aitpune.edu.in/",
      link: "E-LMS",
      logo: `${Elms}`,
    },
    {
      src: "https://mail.office365.com/",
      link: "E-mail",
      logo: `${Email}`,
    },
    {
      src: "/students/e-magazine/annual",
      link: "E-magazine",
      logo: `${Emagazine}`,
    },
    {
      src: "/elibrary/e-library",
      link: "E-Library",
      logo: `${Elibrary}`,
    },
  ];

  return (
    <div className='bg-cblue'>
      <div className='p-10 h-auto max-w-[1536px] m-auto'>
        <div className='text-white text-2xl text-center pb-5 border-b border-b-gradient-to-b from-blue-500 to-white via-blue-500'>
          QUICK LINKS
        </div>

        <div className='text-white flex justify-evenly flex-col md:flex-row items-center'>
          <ImportantLinksCards logo={logo} />
        </div>
      </div>
    </div>
  );
}

export default QuickLinks;
