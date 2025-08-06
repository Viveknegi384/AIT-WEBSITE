import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fetchEmail } from "../../services/operations/emailProxyAPI";

const ContactCard = ({ items }) => {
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
      {items.map((item, id) => (
        <div
          className="shadow-box_shadow py-3 px-4 rounded-xl text-base font-medium"
          key={id}
        >
          <h3 className="text-sub_heading font-bold text-h3">{item.name}</h3>
          <div className="flex gap-4 my-4">
            <FontAwesomeIcon
              icon={["fas", "location-dot"]}
              size="lg"
              style={{ color: "#0c2695", marginTop: "2px" }}
            />
            <p>{item.address}</p>
          </div>

          <div className="flex gap-4 ">
            <FontAwesomeIcon
              icon={["fas", "phone"]}
              size="lg"
              style={{ color: "#0c2695", marginTop: "2px" }}
            />
            <p>{item.number}</p>
          </div>

          <div className="flex gap-4 my-4">
            <FontAwesomeIcon
              icon={["fas", "envelope"]}
              size="lg"
              style={{ color: "#0c2695", marginTop: "2px" }}
            />
            <button
              onClick={() => handleEmailClick(item.key)}
              className="text-blue-500 underline hover:text-blue-700 "
            >
              {item.label}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactCard;
