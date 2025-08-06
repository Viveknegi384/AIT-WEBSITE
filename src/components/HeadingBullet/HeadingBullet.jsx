import React from 'react';
import { fetchEmail } from '../../services/operations/emailProxyAPI';

const HeadingBullet = ({ items }) => {

  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div>
      {items.map((message, id) => (
        <div key={id}>
          {message.heading && (
            <h2 className='text-sub_heading text-h2 font-bold mb-2 mt-4'>{message.heading}</h2>
          )}
          <p className='text-justify text-base font-medium'>{message.para1}</p>
          {message.para && ( // Check if para exists
            <ul className='list-disc ml-4'>
              <li className={`text-justify text-base font-medium ${!message.heading && 'mt-0'}`}>
                {message.para}
                <span className='text-blue-700 px-3'>
               
                  <button onClick={() => handleEmailClick(message.key)}>
                    {message.label}
                  </button>
                </span>
              </li>
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default HeadingBullet;
