import { useState } from "react";
import { NavLink } from "react-router-dom";
import { videoPlayer } from "../../../assets/Images/Open";
import { aitmain } from "../../../../public/files/home/index";
function AboutUsSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // List of allowed video IDs
  const allowedVideoId = "FOQm1JPJ7BI"; // Replace with the actual YouTube video ID

  const handleThumbnailClick = () => {
    setIsVideoPlaying(true);
  };

  return (
    <div className="relative w-full">
      <div className="flex flex-col lg:flex-row mt-20 md:gap-y-[8rem] lg:gap-y-0 lg:gap-[5%] items-center justify-center h-auto m-auto">
        <div className="relative flex h-[25rem] lg:h-[40rem] w-full lg:w-[40%] 2xl:h-[40rem] items-center justify-center bg-cblue">
          {isVideoPlaying ? (
            <iframe
              sandbox="allow-same-origin allow-scripts allow-popups"
              className="absolute flex w-[88%] h-[22rem] md:h-[30rem] md:mt-[30%] lg:mt-0 lg:h-[25rem] xl:h-[22rem] lg:ml-[36%]"
              src={`https://www.youtube-nocookie.com/embed/${allowedVideoId}?si=Qxox2wUOeEBvMJ6-&amp;controls=0&amp;autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <div
              className="absolute flex w-[88%] h-[22rem] md:h-[30rem] md:mt-[30%] lg:mt-0 lg:h-[25rem] xl:h-[22rem] lg:ml-[36%] cursor-pointer"
              onClick={handleThumbnailClick}
            >
              <img
                className="rounded-lg"
                src={aitmain}
                alt="Youtube Video Frame"
              />
              <img
                className="absolute h-16 z-100 top-[45%] left-[45%] 2xl:left-[37%] cursor-pointer"
                alt="Play"
                src={videoPlayer}
              />
            </div>
          )}
        </div>

        <div className="flex flex-col mt-10 lg:mt-0 w-full lg:w-[35%] mx-auto p-[4rem] lg:p-0">
          <div className="text-blue-500 mb-5 font-bold text-left text-lg">
            About us
          </div>
          <h1 className="text-4xl font-bold text-blue-800 mb-4 text-left">
            Dedicated to the service of the nation
          </h1>
          <div className="text-sm text-slate-600 text-justify">
            Welcome to AIT Pune, a leading technical institution dedicated to
            academic excellence and character building. Affiliated with the
            University of Pune and managed by AWES, we offer state-of-the-art
            infrastructure, industry-relevant education, and distinguished
            faculty. Our focus on holistic development and practical learning
            equips students with the skills to excel in their careers and
            contribute meaningfully to society. Join us for a transformative
            journey of discovery and growth, shaping future leaders in
            engineering and beyond.
          </div>
          <div className="w-full">
            <NavLink to="about-us/directors-corner/#">
              <button className="bg-cblue hover:bg-[#4c6af1] text-white font-bold py-2 px-4 rounded-md w-fit mt-5 transition-all ease duration-400 ">
                Learn More
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsSection;
