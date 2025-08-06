import React from "react";

function DateTable({ data, columns, logo }) {
  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }

  var monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  function dateFormat(d) {
    var t = new Date(d);
    return t.getDate() + " " + monthNames[t.getMonth()] + " " + t.getFullYear();
  }

  return (
    <div className='overflow-hidden  rounded-lg border border-gray-300'>
      <table className='min-w-full bg-white border-separate border-spacing-0'>
        <thead className='bg-[#4d6bf1] text-white'>
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className='py-3 px-4 text-left border-b border-gray-300'>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item._id}
              className={`hover:bg-gray-100 ${
                index === 0 ? "rounded-t-lg" : ""
              } ${index === data.length - 1 ? "rounded-b-lg" : ""}`}>
              <td
                className={`flex gap-x-2 items-center py-3 px-4 border-b border-r border-gray-300 ${
                  index === 0 ? "rounded-tl-lg" : ""
                } ${index === data.length - 1 ? "rounded-bl-lg" : ""}`}>
                {logo && <img src={logo} alt='logo' className='h-7 w-7'></img>}
                {dateFormat(item.date)}
              </td>
              <td
                className={`py-3 px-4 border-b border-gray-300 ${
                  index === data.length - 1 ? "rounded-br-lg" : ""
                } ${index === 0 ? "rounded-tr-lg" : ""}`}>
                <a
                  href={item.pdf}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-blue-500 hover:underline'>
                  {item.title.length > 50
                    ? item.title.substring(0, 50) + "..."
                    : item.title}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DateTable;
