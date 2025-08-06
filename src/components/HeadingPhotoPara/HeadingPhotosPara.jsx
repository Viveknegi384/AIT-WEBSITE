import React from 'react';

const HeadingPhotosPara = ({ items, heading, images }) => {
  return (
    <div>
      <h2 className="text-heading font-bold text-h2 mb-4">{heading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <img key={index} src={image} alt={`Photograph ${index + 1}`} className="w-full h-auto object-cover" />
        ))}
      </div>
      <div>
        {items && items.map((item, index) => (
          <p key={index} className="mt-2">{item}</p>
        ))}
      </div>
    </div>
  );
};

export default HeadingPhotosPara;
