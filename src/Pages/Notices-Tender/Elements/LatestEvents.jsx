import LatestEvent from "../../../components/Cards/LatestEventCards.jsx";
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
        )
      )
      .catch((error) => console.error("Error fetching notices:", error));
  }, []);

  return (
    <div>
      <div>
        <div>
          <div className="text-blue-900 font-bold text-3xl mb-6">
            Latest events
          </div>
          <div className="text-justify">
            Explore the pulse of campus life with our vibrant array of the
            latest college events, fostering a dynamic and engaging community.
          </div>
        </div>
      </div>
      <div className="flex flex-wrap">
        <LatestEvent events={notices} />
      </div>
    </div>
  );
}

export default LatestEventsSection;
