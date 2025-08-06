import React from "react";

function LatestEvent({ events }) {
  var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
   
     function dateFormat(d){
       var t = new Date(d);
       return t.getDate()+' '+monthNames[t.getMonth()]+' '+t.getFullYear();
     }
  return (
    <>
      {events.map((events, index) => (
        <div
          key={index}
          className='shadow-md py-4 rounded-lg mx-3 overflow-hidden'
          style={{ height: "210px", width: "250px" }}>
          <div className="h-[100px] w-full overflow-hidden">
          <img src={events.pdf} className="h-[120px] w-[100%] rounded-lg"></img>
          </div>
          <div className="px-6">
            <div className='font-bold text-blue-800 mb-1'>{dateFormat(events.date)}</div>
            <div>{events.title}</div>
          </div>
        </div>
      ))}
    </>
  );
}

export default LatestEvent;
