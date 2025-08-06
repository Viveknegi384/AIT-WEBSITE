import React, { useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function PdfTable({ items, columns, rowsPerPage = 10 }) {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = Math.ceil(items.length / rowsPerPage);

  // Get current page items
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
    <>
      <table className="w-full">
        <thead>
          <tr className="bg-cblue-50 text-white h-14">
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
                  <td key={colIndex} className="text-start p-4">
                    {col.key !== "RowCol2" ? (
                      item[col.key]
                    ) : (
                      <Link
                        to={item.link}
                        className="text-blue-500 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FontAwesomeIcon
                          icon="fa-solid fa-arrow-up-right-from-square"
                          style={{ color: "#0c2695" }}
                          className="hover:cursor-pointer mr-2"
                        />
                        {item.RowCol2}
                      </Link>
                    )}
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
          Previous
        </button>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 mx-1 rounded ${
            currentPage === totalPages
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-cblue-50 text-white"
          }`}
        >
          Next
        </button>
      </div>
    </>
  );
}

PdfTable.propTypes = {
  items: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  rowsPerPage: PropTypes.number,
};

export default PdfTable;
