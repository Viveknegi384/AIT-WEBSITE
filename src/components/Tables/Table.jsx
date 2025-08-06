import React, { useState } from "react";

function Table({ columns, items, rowsPerPage = 15 }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / rowsPerPage);

  const currentItems = items.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="mb-7">
      <table className="w-full">
        <thead>
          <tr className="bg-cblue-50 text-white min-h-14 text-center">
            {columns.map((col, index) => (
              <th key={index} className="py-3 px-3">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item, rowIndex) => {
            const rowStyle =
              rowIndex % 2 === 0
                ? { backgroundColor: "white" }
                : { backgroundColor: "#fafafa" };

            return (
              <tr key={rowIndex} style={rowStyle} className="h-14">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="text-center p-4">
                    {item[col.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="flex justify-end items-center mt-4">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-4 py-2 mx-1 rounded ${
            currentPage === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-cblue-50 text-white"
          }`}
        >
          Prev
        </button>
        {/* {Array.from(
          {
            length: totalPages,
          },
          (_, index) => (
            <button
              key={index}
              onClick={() => handlePageChange(index + 1)}
              className={`px-4 py-2 mx-1 rounded ${
                currentPage === index + 1
              } "bg-blue-500 text-white": "bg-cblue-50" `}
            >
              {index + 1}
            </button>
          )
        )} */}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 mx-1 rounded ${
            currentPage === totalPages
              ? "bg-gray-300"
              : "bg-cblue-50 text-white"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Table;
