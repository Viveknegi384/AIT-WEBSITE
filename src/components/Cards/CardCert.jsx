import React from "react";
import { Link } from "react-router-dom";

const CardCert = ({ text, image, desc }) => {
  return (
    <div className='max-w-80 cursor-pointer hover:bg-transparent'>
      <p className=' underline font-semibold my-3'>{text}</p>
      <img src={image} alt='ariiaertificate' className='h-80 min-w-80 my-3' />
      <p className=' text-sm h-56 z-2 w-full pt-40 px-4 text-transparent hover:text-white flex object-bottom bg-transparent -translate-y-60 underline font-semibold my-3 hover:bg-[#0009]'>
        {desc}
      </p>
    </div>
  );
};

export default CardCert;
