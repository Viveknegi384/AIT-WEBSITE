import React from "react";

const MagazineCard = ({ items }) => {
  return (
    <div>
      {items.map((item, id) => (
        <div
          key={id}
          className='shadow-magazine_card items-center gap-2 p-4 rounded-xl text-black font-bold flex w-fit hover:text-sub_heading hover:cursor-pointer'
          onClick={() => window.open(item.pdf, "_blank")}>
          <img src={item.image} alt={item.name} className='h-48 w-32' />
          <div>
            <p className='h-fit w-fit' style={{ writingMode: "vertical-rl" }}>
              {item.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MagazineCard;
