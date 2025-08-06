import React from "react";
import { Link } from "react-router-dom";

const TestimonalComponent = ({ items }) => {
  return (
    <div>
      {items.map((item, id) => {
        return (
          <div key={id}>
            <div className="flex w-full items-center gap-4 shadow-box_shadow px-3 py-4 mb-4 rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-[103%] hover:bg-gray-100">
              <div className="flex flex-col items-center justify-center w-[22%]">
                <div className="border-[1px] border-gray-400  ">
                  <img src={item.image} alt="" className="h-28 w-28" />
                </div>
                <div className="flex flex-col items-center justify-center">
                  <p className="font-semibold">{item?.name}</p>
                  <p>{item?.rank}</p>
                  <p>{item?.rank2}</p>
                </div>
              </div>
              <div className="w-[78%] text-justify p-2">
                <Link to={item?.link}>
                  <p>{item?.para}</p>
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TestimonalComponent;
