import React from 'react'

const HeadingPhotoPara = ({items,img,heading}) => {
  return (
    <div>
            <h2 className='text-sub_heading text-h2 font-bold mb-2 mt-4'>{heading}</h2>
            <img src={img} alt="" className='w-[90%] h-auto rounded-xl sm:w-[80%] mx-auto sm:mx-0'/>
            <br />
            {items.map((about, id) => (
            <div key={id}>
                <p className='text-justify text-base font-medium'>{about.para}</p>
            </div>
        ))}
    </div>
  )
}

export default HeadingPhotoPara