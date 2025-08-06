import {
  CarouselProvider,
  Slider,
  Slide,
  ButtonBack,
  ButtonNext,
  Image,
} from "pure-react-carousel";
import "pure-react-carousel/dist/react-carousel.es.css";

function CarouselComponent({ images, count }) {
  const visibleSlides =
    window.innerWidth <= 1024
      ? window.innerWidth <= 680
        ? window.innerWidth <= 550
          ? 1
          : 1
        : Math.min(count, 2)
      : count;

  return (
    <CarouselProvider
      naturalSlideWidth={100}
      naturalSlideHeight={35}
      totalSlides={`${images.length}`}
      interval={5000}
      isPlaying={true}
      isBgImage={true}
      visibleSlides={visibleSlides}
      touchEnabled={true}
      hasMasterSpinner
      dragEnabled={true}
      infinite={true}
      isIntrinsicHeight={true}
      className={`bg-white 2xl:rounded-xl${
        count === 1 ? "bg-transparent h-[350px] sm:h-auto  mb-8" : ""
      }`}
    >
      <Slider>
        {images.map((image, index) => (
          <Slide
            key={index}
            index={index}
            style={{
              height: `${count !== 1 ? "50vh" : "75vh"}`,
              maxHeight: `${count !== 1 ? "50px" : "900px"}`,
            }}
            className={`relative overflow-hidden ${
              count !== 1 ? "m-3" : "m-0"
            }`}
          >
            <Image
              src={image}
              alt={`Home-Image-${index}`}
              className={`${
                index != 1 && index != 2 && index != 3 ? "object-cover" : "none"
              } ${
                count === 1 ? "w-full h-[350px] sm:h-[80vh]" : "sm:h-[50vh]"
              }`}
              style={{ maxHeight: `${count === 1 ? "900px" : "500px"}` }}
            />
          </Slide>
        ))}
      </Slider>

      {count !== 1 && (
        <div className="absolute left-[50%] translate-x-[-50%] -translate-y-[200px] px-5 text-white z-10 flex justify-between items-center w-full 2xl:w-[1536px] h-0">
          <ButtonBack className=" bg-slate-300 rounded-full size-8 text-black">
            &#10094;
          </ButtonBack>
          <ButtonNext className="bg-slate-300 rounded-full size-8 text-black">
            &#10095;
          </ButtonNext>
        </div>
      )}
    </CarouselProvider>
  );
}

export default CarouselComponent;
