import React from "react";
import { Link } from "react-router-dom";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

const BulletCard = ({ items, heading, HeadingColor, underlineItems }) => {
  const handleEmailOnClick = async (key) => {
    try {
      const email = await fetchEmail(key);
      window.location.href = `mailto:${email}`;
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="mb-4">
      <div
        className={`shadow-box_shadow py-2 px-4  rounded-2xl font-medium mb-6 text-base `}
      >
        {heading && (
          <h2 className={`${HeadingColor} font-semibold text-xl`}>{heading}</h2>
        )}
        {items && (
          <div>
            <ul className="list-disc ml-4">
              {items.map((item, id) => {
                return item?.label ? (
                  <li key={id}>
                    <button
                      onClick={() => handleEmailOnClick(item?.key)}
                      className="text-blue-500 underline hover:text-blue-700"
                    >
                      {item?.label}
                    </button>
                  </li>
                ) : (
                  <li
                    key={item.id}
                    className={`m-1 ${underlineItems ? "underline" : ""}`}
                  >
                    {item.link ? (
                      <Link
                        to={item?.link}
                        className="text-blue-500"
                        target="_blank"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <p>{item.name}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulletCard;
