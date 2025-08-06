import React from 'react';
import { IECellData } from '../../../../data/StudentData/IECell';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar } from '@fortawesome/free-solid-svg-icons';

const IECellPage = () => {
  const staffInCharge = "Dr Shraddha Oza, ETC";
  const studentInCharge = [
    { name: "Samik Chaudhary", authority: "TE E&TC" },
    { name: "Tanu Sharma", authority: "TE Mech" }
  ];

  return (
    <div className="container mx-auto p-6">
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Innovation and Entrepreneurship Cell</h1>
      <div className="flex justify-between border-b pb-2 mb-4">
        <div>
          <h2 className="font-bold text-gray-700">Staff in Charge</h2>
          <p>{staffInCharge}</p>
        </div>
        <div>
          <h2 className="font-bold text-gray-700">Student in Charge</h2>
          {studentInCharge.map((student, index) => (
            <p key={index}>{student.name}, {student.authority}</p>
          ))}
        </div>
      </div>
      <h2 className="text-xl font-bold text-heading mb-2">Yearwise Activity</h2>
      <ul>
        {IECellData[0].activities.map((activity, index) => (
          <li key={index} className="mb-2">
            <FontAwesomeIcon icon={faCalendar} className="text-blue-500 mr-2" />
            <a href={activity.pdfLink} target="_blank" rel="noopener noreferrer" className=" hover:underline">
              {activity.year}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <a href="https://www.aitecell.in/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
          More Details of Innovation and Entrepreneurship Cell ...(click here)
        </a>
      </div>
    </div>
  );
};

export default IECellPage;
