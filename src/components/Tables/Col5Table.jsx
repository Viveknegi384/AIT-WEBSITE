import React from "react";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

function Col5Table({ items, col1, col2, col3, col4, col5, col6 }) {
  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="mb-7  ">
      <table className="w-full">
        <thead>
          <tr className="bg-cblue-50 text-white min-h-14 text-center">
            <th className="rounded-ss-md py-3 px-3">{col1}</th>
            <th>{col2}</th>
            <th>{col3}</th>
            <th>{col4}</th>
            <th>{col5}</th>

            {/* <th className="rounded-se-md">{col6}</th> */}
          </tr>
        </thead>
        <tbody>
          {items.map((val, index) => {
            let rowStyle = {};
            if (index % 2 === 0) {
              rowStyle = { backgroundColor: "white" };
            } else {
              rowStyle = { backgroundColor: "#fafafa" };
            }
            return (
              <tr key={index} style={rowStyle} className="h-14">
                <td className="text-center p-4">{val.RowCol1}</td>
                <td className="text-center p-4">{val.RowCol2}</td>
                <td className="text-center p-4">{val.RowCol3}</td>
                <td className="text-center p-4">{val.RowCol4}</td>
                <td className="text-center p-4">
                  <button onClick={() => handleEmailClick(val?.key)}>
                    {val.RowCol5}
                  </button>
                </td>
                <td className="text-center p-4">{val.RowCol6}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Col5Table;
