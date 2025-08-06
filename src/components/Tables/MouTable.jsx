import React from 'react';

const MouTable = ({ data }) => {
  return (
    <div className="container mx-auto py-8">
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 ">
          <thead className="bg-cblue text-white">
            <tr>
              <th className="py-2 px-4 border-b">Sr No</th>
              <th className="py-2 px-4 border-b">Academic Year</th>
              <th className="py-2 px-4 border-b">Organisation with which MoU is signed</th>
              <th className="py-2 px-4 border-b">Year of Signing</th>
              <th className="py-2 px-4 border-b">Duration</th>
              <th className="py-2 px-4 border-b">Link to document</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="text-center odd:bg-white even:bg-gray-100">
                <td className="py-2 px-4 border-b">{row.srNo}</td>
                <td className="py-2 px-4 border-b">{row.year}</td>
                <td className="py-2 px-4 border-b">{row.organization}</td>
                <td className="py-2 px-4 border-b">{row.signingYear}</td>
                <td className="py-2 px-4 border-b">{row.duration}</td>
                <td className="py-2 px-4 border-b text-blue-500">
                  <a href={row.link}  target="_blank" rel="noopener noreferrer">MOU</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MouTable;
