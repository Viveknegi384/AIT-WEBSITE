import { useState, useEffect } from "react";
import { useSpring, animated } from "@react-spring/web";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Testdata } from "../../../data/Testimonal/Testimonaldata";

const TestimonialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [imagesToShow, setImagesToShow] = useState(7);
  const testimonialCount = Testdata.length;
  const [springProps, setSpringProps] = useSpring(() => ({
    scale: 1,
    translateY: 0,
  }));

  useEffect(() => {
    const updateImageCount = () => {
      if (window.innerWidth < 424) {
        setImagesToShow(1);
      } else if (window.innerWidth < 676) {
        setImagesToShow(3);
      } else if (window.innerWidth < 956) {
        setImagesToShow(5);
      } else {
        setImagesToShow(7);
      }
    };

    updateImageCount();
    window.addEventListener("resize", updateImageCount);

    return () => {
      window.removeEventListener("resize", updateImageCount);
    };
  }, []);

  const getCircularIndex = (index) => {
    if (index < 0) return testimonialCount + index;
    return index % testimonialCount;
  };

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialCount);
    setIsExpanded(false);
    triggerBounce();
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonialCount - 1 : prevIndex - 1
    );
    setIsExpanded(false);
    triggerBounce();
  };

  const handleImageClick = (index) => {
    setActiveIndex(index);
    setIsExpanded(false);
    triggerBounce();
  };

  const triggerBounce = () => {
    setSpringProps.start({
      scale: 1.4,
      translateY: -10,
      config: { tension: 600, friction: 10 },
    });
    setTimeout(() => {
      setSpringProps.start({
        scale: 1.1,
        translateY: 0,
        config: { tension: 600, friction: 10 },
      });
    }, 200);
  };

  const props = useSpring({ opacity: 1, from: { opacity: 0 } });
  const currentTestimonial = Testdata[getCircularIndex(activeIndex)];
  const isLongReview = currentTestimonial.para.split(" ").length > 50;

  return (
    <div className='box-border flex flex-col items-center bg-gradient-to-b from-gray-950 to-blue-950 py-16 text-white rounded-b-3xl'>
      <h2 className='text-3xl mb-8 font-semibold'>Testimonials</h2>
      <div className='relative flex items-center justify-center'>
        <button
          className='p-2 rounded-full mx-4 md:mx-10 bg-gray-300 opacity-80'
          onClick={prevTestimonial}>
          <FaChevronLeft size={16} className='text-blue-800' />
        </button>

        <div className='flex justify-center items-center gap-4 md:gap-10 h-[200px] m-0'>
          {[...Array(imagesToShow)].map((_, i) => {
            const currentIndex = getCircularIndex(
              activeIndex - Math.floor(imagesToShow / 2) + i
            );

            const isActive = i === Math.floor(imagesToShow / 2);
            const animatedScale = isActive
              ? springProps
              : { scale: 1, translateY: 0 };

            return (
              <animated.div
                key={i}
                style={animatedScale}
                className={`relative rounded-full overflow-hidden transition-transform duration-300 ${
                  isActive
                    ? "w-36 h-36 border-4 border-blue-200"
                    : "opacity-70 w-12 h-12 cursor-pointer"
                }`}
                onClick={() => handleImageClick(currentIndex)}>
                {i !== Math.floor(imagesToShow / 2) && (
                  <div className='absolute inset-0 bg-black opacity-50 z-10'></div>
                )}
                <img
                  src={Testdata[currentIndex].image}
                  alt={Testdata[currentIndex].name}
                  className='object-cover w-full h-full'
                />
              </animated.div>
            );
          })}
        </div>

        <button
          className='p-2 rounded-full mx-4 md:mx-10 bg-gray-300 opacity-80'
          onClick={nextTestimonial}>
          <FaChevronRight size={16} className='text-blue-800' />
        </button>
      </div>

      <animated.div style={props} className='text-center'>
        <h3 className='text-lg font-semibold'>{currentTestimonial.name}</h3>
        <h4 className='text-sm font-semibold'>{currentTestimonial.rank}</h4>
        <div className='h-6'>
          {currentTestimonial.rank2 && (
            <h4 className='text-sm font-semibold'>
              {currentTestimonial.rank2}
            </h4>
          )}
        </div>
        <p
          className={`text-sm max-w-[1200px] w-full md:w-3/5 mx-auto px-4 text-justify ${
            isExpanded ? "" : "max-h-[60px] overflow-hidden"
          }`}
          style={{ minHeight: "60px" }}>
          {currentTestimonial.para}
        </p>
        {isLongReview && !isExpanded && (
          <button
            className='mt-2 text-xs text-blue-400 hover:underline'
            onClick={() => setIsExpanded(true)}>
            Read More
          </button>
        )}
        {isLongReview && isExpanded && (
          <button
            className='mt-2 text-xs text-blue-400 hover:underline'
            onClick={() => setIsExpanded(false)}>
            Read Less
          </button>
        )}
      </animated.div>
    </div>
  );
};

export default TestimonialCarousel;
