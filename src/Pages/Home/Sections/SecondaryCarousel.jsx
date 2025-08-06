import React, { useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { CarouselImages } from "../../../data/Home/AboutCampus";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

const SecondaryCarousel = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalItems = CarouselImages.length;
  const visibleItems = 4;

  const CustomLeftArrow = () => {
    return (
      <button
        className={`p-2 border rounded-full mx-2 transition-colors duration-300 ${
          currentIndex === 0 ? "bg-gray-300 opacity-50" : "bg-gray-300"
        }`}
        onClick={() => {
          carouselRef.current.previous();
          setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
        }}
        disabled={currentIndex === 0}
      >
        <FaChevronLeft
          className={` ${
            currentIndex === 0 ? "text-gray-400" : "text-blue-800"
          }`}
        />
      </button>
    );
  };

  const CustomRightArrow = () => {
    return (
      <button
        className={`p-2 border rounded-full mx-2 transition-colors duration-300 ${
          currentIndex >= totalItems - visibleItems
            ? "bg-gray-300 opacity-50"
            : "bg-gray-300"
        }`}
        onClick={() => {
          carouselRef.current.next();
          setCurrentIndex((prevIndex) =>
            Math.min(prevIndex + 1, totalItems - visibleItems)
          );
        }}
        disabled={currentIndex >= totalItems - visibleItems}
      >
        <FaChevronRight
          className={`${
            currentIndex >= totalItems - visibleItems
              ? "text-gray-400"
              : "text-blue-800"
          }`}
        />
      </button>
    );
  };

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    laptop: {
      breakpoint: { max: 1024, min: 676 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 676, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const getScrollPercentage = () => {
    return ((currentIndex / (totalItems - visibleItems)) * 100).toFixed(2);
  };

  return (
    <div className="h-[700px] bg-[#FFFFFF] content-center">
      <div className="max-w-screen-2xl mx-auto w-full flex flex-col">
        <div className="flex flex-col lg:items-center my-8 w-full text-slate-100 text-xl lg:text-3xl font-bold">
          <h1 className="text-[#0C2695] mb-10 ml-4 font-bold text-[2rem]">
            Campus Life
          </h1>
        </div>

        <div className="relative z-20 mb-10 mx-4 md:mx-16">
          <Carousel
            ref={carouselRef}
            responsive={responsive}
            containerClass="carousel-container"
            itemClass="carousel-item"
            arrows={false}
            afterChange={(previousSlide, { currentSlide }) =>
              setCurrentIndex(currentSlide)
            }
          >
            {CarouselImages.map((item) => (
              <div key={item.id} className="relative group">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-500 transform translate-y-full group-hover:translate-y-0" />
                <div className="absolute bottom-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm">{item.subtext}</p>
                </div>
              </div>
            ))}
          </Carousel>

          <div className="relative flex flex-row justify-between md_custom:justify-start items-center xsm:mt-5 py-10">
            <div className="hidden xsm:flex relative w-1/3 min-w-[250px] h-3 bg-gray-300 rounded-lg">
              <div
                className="absolute h-full bg-cblue rounded-lg transition-all duration-500"
                style={{
                  width: `${getScrollPercentage()}%`,
                  left: 0,
                }}
              />
            </div>
            <div className="absolute xsm:right-0">
              <CustomLeftArrow />
              <CustomRightArrow />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondaryCarousel;
