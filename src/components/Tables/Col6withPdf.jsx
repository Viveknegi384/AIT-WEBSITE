import React from 'react';
import { Link } from 'react-router-dom';

function Col6withPdf({ items, col1, col2, col3 , col4 , col5 ,col6}) {
  return (
    <div className='mb-7 overflow-x-scroll'>
      <table className='w-full '>
        <thead>
          <tr className='bg-cblue-50 text-white min-h-14 text-center'>
            <th className='rounded-ss-md py-3 px-3'>{col1}</th>
            <th>{col2}</th>
            <th>{col3}</th>
            <th>{col4}</th>
            <th>{col5}</th>
            <th className='rounded-se-md'>{col6}</th>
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
              <tr key={key} style={rowStyle} className='h-14 '>
                <td className='text-center p-4'>{val.RowCol1}</td>
                <td className='text-center p-4'>{val.RowCol2}</td>
                <td className='text-center p-4'>{val.RowCol3}</td>
                <td className='text-center p-4'>{val.RowCol4}</td>
                <td className='text-center p-4'>{val.RowCol5}</td>
                <Link to={val.link} target="_blank" className='flex justify-center'><td className='text-center p-4 text-blue-500 underline ' >{val.RowCol6}</td></Link>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Col6withPdf;
