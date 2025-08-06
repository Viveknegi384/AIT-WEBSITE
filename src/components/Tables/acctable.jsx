import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function AccTable({ aacdata }) {
  return (
    <table className='w-full '>
      <thead>
        <tr className='bg-cblue-50 text-white h-14'>
          <th className='text-left rounded-ss-md p-4'>Academic Year</th>
          <th className='text-left rounded-se-md p-4'>Month</th>
        </tr>
      </thead>
      <tbody>
        {aacdata.map((val, key) => {
          const rowStyle = key % 2 === 0 ? { backgroundColor: "white" } : { backgroundColor: "#fafafa" };
          return (
            <tr key={key} style={rowStyle} className='h-14'>
              <td className='text-left p-4'>{val.year}</td>
              <td className='text-left p-4'>
                <Link to={val.link} target="_blank" rel="noopener noreferrer">
                  <FontAwesomeIcon
                    icon="fa-solid fa-arrow-up-right-from-square"
                    style={{ color: "#0c2695" }}
                    className='hover:cursor-pointer mr-2'
                  />
                
                {val.month}
                </Link>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

AccTable.propTypes = {
  aacdata: PropTypes.array.isRequired,
};

export default AccTable
