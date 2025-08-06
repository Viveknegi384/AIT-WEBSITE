import {
  HomeCarousel1,
  HomeCarousel2,
  HomeCarousel3,
  HomeCarousel4,
  HomeCarousel5,
  HomeCarousel6,
  HomeCarousel7,
  HomeCarousel8,
  HomeCarousel9,
} from "../../../public/files/AIT photos/HomeCarousel/index";

import getFilePath from "../../utils/getFilePath";

const Responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const Image1 = getFilePath(HomeCarousel1);
const Image2 = getFilePath(HomeCarousel2);
const Image3 = getFilePath(HomeCarousel3);
const Image4 = getFilePath(HomeCarousel4);
const Image5 = getFilePath(HomeCarousel5);
const Image6 = getFilePath(HomeCarousel6);
const Image7 = getFilePath(HomeCarousel7);
const Image8 = getFilePath(HomeCarousel8);
const Image9 = getFilePath(HomeCarousel9);

const CarouselImages = [
  {
    id: 1,
    img: Image1,
    title: "Aryabhatta Centre",
    subtext:
      "Aryabhatta Centre, the central library of AIT Pune, also features a reading hall, Manekshaw Hall, and interview rooms.",
  },
  {
    id: 2,
    img: Image2,
    title: "AIT PUNE",
    subtext: "This is the front elevation of our college, AIT Pune.",
  },
  {
    id: 3,
    img: Image3,
    title: "Recreational Room",
    subtext:
      "This is the vibrant recreational room located in the girls' hostel.",
  },
  {
    id: 4,
    img: Image4,
    title: "Reading Hall",
    subtext: "A dedicated Reading Hall for both boys and girls.",
  },
  {
    id: 5,
    img: Image5,
    title: "OAC",
    subtext: "An open-air cafeteria located at the heart of our college.",
  },
  {
    id: 6,
    img: Image6,
    title: "Campus View",
    subtext: "A stunning campus vista captured from a bird's-eye perspective.",
  },
  {
    id: 7,
    img: Image7,
    title: "Volleyball Court",
    subtext:
      "An exhilarating intra-college volleyball match played by the girls.",
  },
  {
    id: 8,
    img: Image8,
    title: "Food Court",
    subtext: "Welcome to our campus's culinary haven, the Food Court.",
  },
  {
    id: 9,
    img: Image9,
    title: "Basketball Court",
    subtext: "Our campus boasts two fully equipped basketball courts.",
  },
];

export { Responsive, CarouselImages };
