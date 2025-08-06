import PropTypes from "prop-types";

const PhotoHeader = ({ items, title, image }) => {
  return (
    <div className="w-full flex justify-between pl-6 lg:pl-36">
      <div className="lg:w-1/2">
        <h1 className="text-heading font-bold text-h1 my-7">{title}</h1>
        {items.map((item, index) => {
          return (
            <div key={index}>
              <h2 className="text-sub_heading font-semibold mb-5 mt-5">
                {item.title}
              </h2>
              <ul className="list-disc ml-5 lg:ml-5">
                {item.description.map((desc, index) => {
                  return (
                    <li key={index} className="text-justify mr-6 lg:mr-[15%] ">
                      {desc}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="hidden w-2/5 bg-gradient-to-r from-cblue-100 to-cblue-50 relative lg:flex items-center justify-end py-12">
        <img
          src={image}
          className=" mr-36 rounded-lg  min-h-[4/5] lg:h-auto"
        ></img>
      </div>
    </div>
  );
};

PhotoHeader.propTypes = {
  items: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
};

export default PhotoHeader;
