// HeadingBulletList.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function HeadingBulletLinks({ items }) {
    return (
        <>
            {items.map((item, index) => (
                <div key={index}>
                    <h2 className='text-sub_heading text-h3 lg:text-h2 font-bold mb-2 mt-4'>{item.heading}</h2>
                    <ul className="list-disc">
                        {item.pdfs.map((pdf, pdfIndex) => (
                            <li className="mx-5 my-2" key={pdfIndex}>
                                <Link to={pdf.link} target="_blank" rel="noopener noreferrer">
                                    {pdf.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}
