import React from "react";
function ResultGraph({ resultGraph }) {
  return (
    <div className='mb-4'>
      <img
        src={resultGraph[0]}
        alt=''
        className='h-[24rem] w-[48rem] border-black border-2'
      />
      <br />
      <img
        src={resultGraph[1]}
        alt=''
        className='h-[24rem] w-[48rem] border-black border-2'
      />
    </div>
    // use map function
  );
}

export default ResultGraph;
