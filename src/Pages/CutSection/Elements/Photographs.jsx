import React from 'react';

const imageUrls = [
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-8.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-7.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-6.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-5.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-4.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/CUT-SECTION-2.jpg'
];

const Photographs = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Photographs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {imageUrls.map((url, index) => (
          <img key={index} src={url} alt={`Photograph ${index + 1}`} className="w-full h-full object-cover" />
        ))}
      </div>
    </div>
  );
};

export default Photographs;
