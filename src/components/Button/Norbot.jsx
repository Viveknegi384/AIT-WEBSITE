import React from "react";

function Norbot({ title, link = "#" }) {
  return (
    <a href={link} target="_blank">
      <button className="bg-[#0c2595] hover:bg-[#4c6af1] text-white font-bold py-2 px-4 rounded-md">
        {title}
      </button>
    </a>
  );
}

export default Norbot;
