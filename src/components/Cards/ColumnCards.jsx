function ColumnCards({ data }) {

  var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
 "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function dateFormat(d){
    var t = new Date(d);
    return t.getDate()+' '+monthNames[t.getMonth()]+' '+t.getFullYear();
  }

  if (!data) {
    return <div>No data available</div>;
  }
  return (
    <>
      {data.map((element, index) => (
        <div
          key={element._id}
          className='shadow-md mt-10 mx-3 px-6 rounded-lg py-4'
          style={{ height: "140px", width: "250px" }}>
          <div className='font-bold text-blue-800 mb-2'>{dateFormat(element.date)}</div>
          <a href={element.pdf}>
            <div className="text-none hover:text-cblue-50">{element.title}</div>
          </a>
        </div>
      ))}
    </>
  );
}

export default ColumnCards;
