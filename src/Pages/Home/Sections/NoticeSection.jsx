import React, { useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { link } from "../../../assets/Images/Open";
import { getAllDepartmentNotice } from "../../../services/operations/departNoticeAPI";
import SpinLoader from "../../../components/Loaders/SpinLoader";
import { notice } from "../../../assets/Images/Open";

const NoticeSection = () => {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(true);
  const visibleItems = 4;

  useEffect(() => {
    getAllDepartmentNotice()
      .then((result) => {
        setNotices(
          result
            .filter(
              (item) => item.category === "Notices" && item.departId === "ADMIN"
            )
            .sort((a, b) => new Date(b.date) - new Date(a.date))
        );
        setLoadingNotices(false);
      })
      .catch((error) => {
        console.error("Error fetching notices:", error);
      });
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const options = { day: "2-digit", month: "short", year: "numeric" };
    return date.toLocaleDateString("en-GB", options).replace(/,/g, "");
  };

  const formatTitle = (title) => {
    const maxLength = 30;
    let formattedTitle = title.charAt(0).toUpperCase() + title.slice(1);

    if (formattedTitle.length > maxLength) {
      formattedTitle = formattedTitle.slice(0, maxLength) + "...";
    }

    return formattedTitle;
  };

  const groupedNotices = notices.reduce((acc, notice) => {
    const date = notice.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(notice);
    return acc;
  }, {});

  const totalItems = Object.keys(groupedNotices).length;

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
    tablet: {
      breakpoint: { max: 1024, min: 676 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 676, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="h-full lg:min-h-[500px] bg-[#F0F1F6]">
      <div className="max-w-screen-2xl mx-auto w-full flex flex-col">
        <div className="flex ml-4 lg:ml-12 items-center my-8 text-slate-100 font-bold mt-20">
          <img src={notice} className="mb-3 mr-2"></img>
          <h1 className="text-heading text-center font-bold text-[2rem] mb-5 sm:mb-5">
            Notices
          </h1>
        </div>

        {loadingNotices ? (
          <SpinLoader />
        ) : (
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
              {Object.entries(groupedNotices).map(([date, notices], index) => (
                <div
                  key={date}
                  className="group flex flex-col bg-white rounded-lg p-4 "
                  style={{
                    marginRight: index < totalItems - 1 ? "1.5rem" : "0",
                  }}
                >
                  <h1 className="text-cblue text-lg font-bold mb-4 ">
                    {formatDate(date)}
                  </h1>
                  <div
                    className={`flex flex-col space-y-2 ${
                      notices.length > 3
                        ? "max-h-60 overflow-y-auto overflow-x-hidden"
                        : ""
                    }`}
                  >
                    {notices.map((item, noticeIndex) => (
                      <div key={item.id} className="my-3">
                        <div className="flex items-center justify-between mb-2 ">
                          <h3 className="text-md text-wrap">
                            {formatTitle(item.title)}
                          </h3>
                          <a
                            href={item.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={link}
                              alt="link"
                              className="h-6 w-6 ml-2"
                            />
                          </a>
                        </div>
                        {noticeIndex < notices.length - 1 && (
                          <hr className="border-t border-gray-300 mt-5" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Carousel>

            <div className="relative flex flex-row justify-between items-center py-10">
              <div className="hidden sm:flex relative w-1/3 h-3 bg-gray-300 rounded-lg">
                <div
                  className="absolute h-full bg-cblue rounded-lg transition-all duration-500"
                  style={{
                    width: `${
                      (currentIndex / (totalItems - visibleItems)) * 100
                    }%`,
                  }}
                />
              </div>
              <div className="absolute right-0">
                <CustomLeftArrow />
                <CustomRightArrow />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticeSection;
