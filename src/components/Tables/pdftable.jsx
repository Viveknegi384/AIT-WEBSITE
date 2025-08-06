import React from "react";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

function PdfTable({ items }) {
  return (
    <table className="w-full">
      <tbody>
        {items.map((val, key) => {
          let rowStyle = {};
          if (key % 2 != 0) {
            rowStyle = { backgroundColor: "white" };
          } else {
            rowStyle = { backgroundColor: "#fafafa" };
          }
          return (
            <tr key={key} style={rowStyle} className="h-14">
              <Link to={val.link} target="_blank">
                <td className="text-left font-semibold p-4">
                  <FontAwesomeIcon
                    icon="fa-solid fa-arrow-up-right-from-square"
                    style={{ color: "#0c2695" }}
                    className="hover:cursor-pointer mr-2 font-medium"
                  />{" "}
                  {val.name} {val.acadYear}
                </td>
              </Link>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

PdfTable.propTypes = {
  items: PropTypes.array.isRequired,
};

export default PdfTable;
