import React from "react";

function Col4TablewithLinks({ items, col1, col2, col3, col4 }) {
  return (
    <div className="mb-7">
      <table className="w-full">
        <thead>
          <tr className="bg-cblue-50 text-white min-h-14 text-center">
            <th className="rounded-ss-md py-3 px-3">{col1}</th>
            <th>{col2}</th>
            <th>{col3}</th>
            <th className="rounded-se-md">{col4}</th>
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
                <td className="text-center p-4">{val.RowCol1}</td>
                <td className="text-center p-4">
                  <a href={val.link} target="_blank" className="leading-3">
                    {val.RowCol2}
                  </a>
                </td>
                <td className="text-center p-4">{val.RowCol3}</td>
                <td className="text-center p-4">{val.RowCol4}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Col4TablewithLinks;
