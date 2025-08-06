import React from 'react';

const HeadingPara = ({ items }) => {
  return (
    <div>
        {items.map((message, id) => (
            <div key={id}>
                <h2 className='text-sub_heading text-h2 font-bold mb-2 mt-4'>{message.heading}</h2>
                <p className='text-justify text-base font-medium'>{message.para}</p>
            </div>
        ))}
    </div>
  );
};

export default HeadingPara;
