import React from 'react';

import HeadingPhotoPara from '../../../components/HeadingPhotoPara/HeadingPhotoPara';

import { Card, Paragraph } from '../../../components/Defaults';
import { BmwTwinData, Note, Note2 } from '../../../data/BmwTwinData/BmwTwinData';

const imageUrls = [
  'https://edu.aitpune.in/departments/Mech/Special+Services/1.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/2.jpg',
  'https://edu.aitpune.in/departments/Mech/Special+Services/3.jpg'
];

const Description = () => {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>Description</h1>
      
      <div>
        <HeadingPhotoPara
          items={BmwTwinData}
          heading='BMW Twinpower Turbo In-Line 4-Cylinder 2.0 Litre Diesel Engine and 8-Speed Steptronic Automatic Transmission'
        ></HeadingPhotoPara>
      </div>
      <br></br>
      <div className="flex flex-wrap justify-center gap-4 mb-7">
        {imageUrls.map((url, index) => (
          <img key={index} src={url} alt={`BMW Twinpower ${index + 1}`} className="w-full sm:w-1/3 md:w-1/4 h-auto object-cover" />
        ))}
      </div>
      <div>
        <Card.bullet items={Note} HeadingColor='text-sub_heading' />
      </div>

      <Paragraph 
        list={['BMW Eight Speed Steptronic Automatic Transmission']}
        bold
      />
      
      <div>
        <Card.bullet items={Note2} HeadingColor='text-sub_heading' />
      </div>
    </div>
  );
};

export default Description;
