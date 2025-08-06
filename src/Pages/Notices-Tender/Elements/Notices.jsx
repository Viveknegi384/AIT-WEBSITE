import React, { useEffect, useState } from "react";
import { getAllDepartmentNotice } from "../../../services/operations/departNoticeAPI";
import SpinLoader from "../../../components/Loaders/SpinLoader.jsx";
import DateTable from "../../../components/Tables/DateTable.jsx";
import { notice_calender, notice } from "../../../assets/Images/Open/index.js";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const noticePerPage = 6;

  useEffect(() => {
    getAllDepartmentNotice()
      .then((result) => {
        setNotices(
          result
            .filter((notice) => notice.category === "Notices")
            .sort((a, b) => new Date(b.date) - new Date(a.date))
        );
        setLoadingNotices(false);
      })
      .catch((error) => console.error("Error fetching notices:", error));
  }, []);

  const indexOfLastNotice = currentPage * noticePerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticePerPage;
  const currentNotices = notices.slice(indexOfFirstNotice, indexOfLastNotice);
  const totalPages = Math.ceil(notices.length / noticePerPage);

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const columns = ["Date", "Title"];

  return (
    <div>
      <div>
        <div>
          <div className="flex items-center gap-x-3 text-blue-900 font-bold text-3xl mb-6">
            <img src={notice} alt="tender-logo" className="h-full w-12"></img>
            <h2>Notices</h2>
          </div>
          <div className="text-justify">
            Stay updated with the latest college announcements and important
            information.
          </div>
        </div>
      </div>
      {loadingNotices ? (
        <div className="h-[401px]">
          <SpinLoader />
        </div>
      ) : (
        <div>
          <div className="mt-5">
            <DateTable
              data={currentNotices}
              columns={columns}
              logo={notice_calender}
            />
          </div>

          <div className="mt-8 flex justify-center items-center mx-auto">
            <button
              onClick={() => handlePageClick(currentPage - 1)}
              disabled={currentPage === 1}
              className="mx-2 px-4 py-2 border-[2px] border-blue-800 text-blue-800 font-medium rounded-xl"
            >
              Prev
            </button>
            <span className="mx-4 text-blue-800 font-bold">
              {currentPage} / {totalPages}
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
      )}
    </div>
  );
}
