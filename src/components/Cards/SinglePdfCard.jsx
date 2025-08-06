import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';

const SinglePdfCard = ({ items }) => {
  return (
    <div className='mb-4'>
      {items.map((item, id) => (
        <div className={`shadow-syllabus_card py-8 px-4 flex rounded-2xl font-medium gap-3 mb-6 text-base`} key={id}>
          <FontAwesomeIcon icon="fa-solid fa-arrow-up-right-from-square" style={{ color: "#0c2695" }} className='hover:cursor-pointer mt-1' />
          <Link to={item.link || item.pdf} target="_blank" rel="noopener noreferrer">{item.name || item.title}</Link>
        </div>
      ))}
    </div>
  );
};

export default SinglePdfCard;
