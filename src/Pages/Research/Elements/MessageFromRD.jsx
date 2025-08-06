import React from "react";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import { message } from "../../../data/ResearchData/MessageFromRDdata";
import { Dr_Seema_Tiwari } from "../../../assets/Images/Department_pic/AsgeImages/index";
import { fetchEmail } from "../../../services/operations/emailProxyAPI";

const MessageFromRD = () => {
  const emailLink = [
    {
      label: "Mail to Deanrd",
      key: "deanrd",
    },
    { label: "Mail to Seema Tiwari", key: "stiwari" },
  ];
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
      <h1 className="text-heading font-bold text-h1 mb-7 sm:text-left text-center">
        Message From Dean R&D
      </h1>
      <div className="text-justify font-medium text-base">
        <div className="flex gap-4 ">
          <div className="overflow-hidden h-32 w-32  rounded-full relative">
            <img src={Dr_Seema_Tiwari} alt="" className="w-32 absolute  " />
          </div>
          <div>
            <p className="text-2xl font-semibold ">Dr Seema Tiwari</p>
            <p className="text-heading text-sm font-medium py-1">Dean R&D</p>
            <p className="text-gray_color text-sm font-medium">
              Contact :{" "}
              <span className="text-sub_heading text-sm font-medium">
                7249250184 ext 3101
              </span>
            </p>
            <div className="flex flex-col text-sub_heading text-sm font-medium">
              {emailLink.map((elink, index) => (
                <li key={index}>
                  <button onClick={() => handleEmailClick(elink.key)}>
                    {elink.label}
                  </button>
                </li>
              ))}{" "}
            </div>
          </div>
        </div>

        <HeadingPara items={message}></HeadingPara>
      </div>
    </div>
  );
};

export default MessageFromRD;
