import React from 'react';

function PlacementTable({ items, median }) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full'>
        <tr className='bg-cblue-50 text-white min-h-14 text-center'>
          <td className='rounded-ss-md py-5 px-4'>Year Of Completion</td> {/* Increased padding */}
          <td className='py-5 px-4'>Student Registered</td> {/* Increased padding */}
          <td className='py-5 px-4'>Student Placed (No)</td> {/* Increased padding */}
          <td className='py-5 px-4'>Student Placed (%)</td> {/* Increased padding */}
          <td className='py-5 px-4'>Highest Salary (lpa)</td> {/* Increased padding */}
          <td className='rounded-se-md py-5 px-4'>Avg Salary (lpa)</td> {/* Increased padding */}
        </tr>
        {items.map((val, key) => {
          let rowStyle = {};
          if (key % 2 === 0) {
            rowStyle = { backgroundColor: 'white' };
          } else {
            rowStyle = { backgroundColor: '#fafafa' };
          }
          return (
            <tr key={key} style={rowStyle} className='h-14'>
              <td className='text-center p-4'>{val.year}</td>
              <td className='text-center p-4'>{val.student_registered}</td>
              <td className='text-center p-4'>{val.student_placed_in_no}</td>
              <td className='text-center p-4'>{val.student_placed_in_percent}</td>
              <td className='text-center p-4'>{val.highest_sal}</td>
              <td className='text-center p-4'>{val.avg_sal}</td>
              {median && <td className='text-center p-4'>{val.avg_12_month_sal}</td>}
            </tr>
          );
        })}
      </table>
    </div>
  );
}

export default PlacementTable;
