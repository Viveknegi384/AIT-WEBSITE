import React, { useEffect, useState } from "react";
import ColumnCards from "../../../components/Cards/ColumnCards";
import { getAllDepartmentNotice } from "../../../services/operations/departNoticeAPI";
import ColumnCardPaginated from "../../../components/Cards/ColumnCardPaginated";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 6;

  useEffect(() => {
    getAllDepartmentNotice()
      .then((result) =>
        setNotices(
          result
            .filter((notices) => notices.category === "Notices")
            .sort((a, b) => new Date(b.date) - new Date(a.date))
        )
      )
      .catch((error) => console.error("Error fetching notices:", error));
  }, []);

  if (!notices || notices.length === 0) {
    return <div>No Data Available</div>;
  }

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = notices.slice(indexOfFirstCard, indexOfLastCard);
  const totalPages = Math.ceil(notices.length / cardsPerPage);

  const handlePageClick = (pageNum) => {
    setCurrentPage(pageNum);
  };

  return (
    <div>
      <div>
        <div>
          <div className="text-blue-900 font-bold text-3xl mb-6">Notices</div>

          <div className="text-justify">
            Stay updated with the latest college announcements and important
            information
          </div>
        </div>
      </div>
      <div className="flex  flex-wrap">
        <ColumnCardPaginated data={currentCards} />

        {/* <ColumnCards data={notices} /> */}
      </div>
      <div className="mt-8 flex justify-center items-center mx-auto">
        <button
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          className="mx-2 px-4 py-2 border-[2px] border-blue-800 text-blue-800 font-medium rounded-xl"
        >
          Prev
        </button>
        <span>
          {currentPage}/{totalPages}
        </span>
        <button
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="mx-2 px-4 py-2 border-[2px] border-blue-800 text-blue-800 font-medium rounded-xl"
        >
          Next
        </button>
      </div>
    </div>
  );
}
