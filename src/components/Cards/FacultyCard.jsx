import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

const FacultyCard = ({ branch }) => {
  const handleEmailClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap justify-around">
        {branch.map((faculty, id) => (
          <div
            className="w-72 shadow-faculty_card  inline-block border-2xl rounded-2xl my-4"
            key={id}
          >
            <div className="pt-5 p-3">
              <div className="overflow-hidden h-24 w-24 mx-auto rounded-full relative">
                <img
                  src={faculty.img}
                  alt=""
                  className={`w-24 absolute scale-150 top-7 ${faculty.top} ${faculty.left} ${faculty.right}`}
                />
              </div>
              <p className="font-bold text-black text-base my-2">
                {faculty.name}
              </p>
              <p className="text-heading text-sm font-semibold my-2">
                {faculty.desination}
              </p>
              <p className="text-gray_color text-sm font-semibold my-2">
                {faculty.branch}
              </p>
              <p className="text-heading text-sm font-semibold">
                {faculty.mail}
              </p>
              <button
                className="text-gray_color text-base "
                onClick={() => handleEmailClick(faculty.key)}
              >
                {faculty.label}
              </button>
            </div>
            <div className="w-full h-10 bg-sub_heading text-white font-bold text-center pt-1 rounded-b-2xl ">
              <Link
                to={faculty.link}
                className="hover:underline"
                target="_blank"
              >
                View More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

FacultyCard.propTypes = {
  branch: PropTypes.array.isRequired,
};

export default FacultyCard;
