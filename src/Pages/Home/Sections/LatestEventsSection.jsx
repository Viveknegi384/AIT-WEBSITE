import LatestEvent from "../../../components/Cards/LatestEventCards.jsx";
import { events, react } from "../../../assets/Images/Open/index.js";
import { useNavigate } from "react-router-dom";
import { EventData } from "../../Notices-Tender/Elements/data.jsx";
import React, { useEffect, useState } from "react";
import { getAllDepartmentNotice } from "../../../services/operations/departNoticeAPI";
function LatestEventsSection() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    getAllDepartmentNotice()
      .then((result) =>
        setNotices(
          result
            .filter((notices) => notices.category === "Events")
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 4)
        )
      )
      .catch((error) => console.error("Error fetching notices:", error));
  }, []);

  const navigate = useNavigate();

  return (
    <div className='px-10 my-20 max-w-[1536px] m-auto'>
      <div className='flex flex-col gap-x-4 lg:flex-row justify-evenly'>
        <div className=''>
          <div className='flex mb-2'>
            <img src={events} className='object-contain mr-4'></img>
            <div className='text-blue-900 font-bold text-2xl'>
              Latest events
            </div>
          </div>
          <div className='text-justify'>
            Explore the pulse of campus life with our vibrant array of the
            latest college events, fostering a dynamic and engaging community.
          </div>
        </div>
        <button
          onClick={() => {
            navigate("Notices-Tender/latestevents");
          }}
          className='bg-cblue hover:bg-[#4c6af1] text-white font-bold py-2 px-2 w-fit rounded-md h-15 mt-5 md:w-20 xl:w-20  '>
          View all
        </button>
      </div>
      <div className='flex justify-center max-lg:flex-wrap'>
        <LatestEvent events={notices} />
      </div>
    </div>
  );
}

export default LatestEventsSection;
