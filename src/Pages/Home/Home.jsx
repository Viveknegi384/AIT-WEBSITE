import { useEffect } from "react";
import "react-multi-carousel/lib/styles.css";
import HomeCarousel from "./Sections/carousel-master.jsx";
import AboutUsHome from "./Sections/AboutUsSection.jsx";
import ImportantLinksSection from "./Sections/ImportantLinksSection.jsx";
import LatestEventsSection from "./Sections/LatestEventsSection.jsx";
import DepartmentSection from "./Sections/DepartmentSection.jsx";
import MovingText from "./Sections/Word Moving Section/WordMovingSection.jsx";
import SecondaryCarousel from "./Sections/SecondaryCarousel.jsx";
import ImportantForms from "./Sections/ImportantForms.jsx";
import TestimonialCarousel from "./Sections/TestimonialCarousel.jsx";
import NoticeSection from "./Sections/NoticeSection.jsx";
import {
  accredation,
  acheivers,
  ranking,
} from "../../assets/Images/AboutUsImages/index.js";
import {
  aitcampus,
  aitmain,
  aitgate,
} from "../../../public/files/home/index.js";
import getFilePath from "../../utils/getFilePath.js";
function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    console.log(getFilePath(aitgate), aitgate);
  }, []);

  return (
    <>
      <MovingText />
      <HomeCarousel
        images={[
          getFilePath(aitcampus),
          ranking,
          acheivers,
          accredation,
          getFilePath(aitmain),
          getFilePath(aitgate),
        ]}
        count={1}
      />

      <DepartmentSection />

      <AboutUsHome />

      <NoticeSection />

      <SecondaryCarousel />

      <TestimonialCarousel />

      <ImportantLinksSection />

      <ImportantForms />

      <LatestEventsSection />
    </>
  );
}

export default Home;
