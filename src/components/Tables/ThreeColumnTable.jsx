import React from "react";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

function ThreeColumnTable({ items, col1, col2, col3 }) {
  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="mb-7 overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-cblue-50 text-white min-h-14 text-start">
            <th className="rounded-ss-md py-3 px-4">{col1}</th>
            <th className="text-start px-4">{col2}</th>
            <th className="rounded-se-md text-start px-4">{col3}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((val, key) => {
            let rowStyle = {};
            if (key % 2 === 0) {
              rowStyle = { backgroundColor: "white" };
            } else {
              rowStyle = { backgroundColor: "#fafafa" };
            }
            return (
              <tr key={key} style={rowStyle} className="h-14">
                <td className="text-start p-4">{val.RowCol1}</td>
                <td className="text-start p-6">{val.RowCol2}</td>
                <td className="text-start p-4">{
                  val.RowCol3 ? val?.RowCol3 : <button onClick={() => handleEmailClick(val.key)}>{val.label}</button>
                  }
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ThreeColumnTable;
