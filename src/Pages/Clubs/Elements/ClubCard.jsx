import React, { useState } from "react";
import { ClubInfo } from "./ClubsData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ClubCard() {
  const [currentContents, setCurrentContents] = useState(
    Array(ClubInfo.length).fill("about")
  );

  function changeContent(index, newContent) {
    const newContents = [...currentContents];
    newContents[index] = newContent;
    setCurrentContents(newContents);
  }

  return (
    <>
      {ClubInfo.map((info, index) => (
        <div
          key={index}
          className="w-[24rem] text-justify p-4 shadow-lg rounded-md min-h-[29rem] my-8 mx-4"
        >
          <div className="mb-3">
            <img
              className="h-[7rem] w-[7rem] mt-[-4rem] border-solid border-[0.1rem] border-black mx-auto rounded-[50%]"
              src={info.clubLogo}
              alt="Club Logo"
            />
          </div>
          <div className="text-center font-bold text-2xl text-cblue">
            {info.clubName}
          </div>
          <div className="flex justify-evenly mt-[6%]">
            <button
              className={`py-1 px-2 m-1 border-solid border-[0.1rem] border-cblue-50 text-cblue-50 rounded-md ${
                currentContents[index] === "about"
                  ? "bg-cblue-50 text-white"
                  : "bg-white"
              }`}
              onClick={() => changeContent(index, "about")}
            >
              About
            </button>
            <button
              className={`py-1 px-1 m-1 border-solid border-[0.1rem] border-cblue-50 text-cblue-50 rounded-md ${
                currentContents[index] === "coordinators"
                  ? "bg-cblue-50 text-white"
                  : "bg-white"
              }`}
              onClick={() => changeContent(index, "coordinators")}
            >
              Coordinator
            </button>
            <button
              className={`py-1 px-1 m-1 border-solid border-[0.1rem] border-cblue-50 text-cblue-50 rounded-md ${
                currentContents[index] === "activities"
                  ? "bg-cblue-50 text-white"
                  : "bg-white"
              }`}
              onClick={() => changeContent(index, "activities")}
            >
              Activities
            </button>
          </div>
          <div className="mt-7">
            {currentContents[index] === "about" && <div>{info.about}</div>}
            {currentContents[index] === "coordinators" && (
              <div className="font-left ">
                <div className="flex justify-between ">
                  <div className="font-bold">Name</div>
                  <div className="font-bold">Authority</div>
                </div>
                {info.coordinators.map((person, key) => (
                  <div key={key} className="flex justify-between ">
                    <div className="p-1 my-2 ">{person.name}</div>
                    <div className="p-1 my-2 ">{person.authority}</div>
                  </div>
                ))}
              </div>
            )}
            {currentContents[index] === "activities" && (
              <div>
                {info.activities.map((activity, key) => (
                  <div key={key} className="p-1 my-2">
                    <FontAwesomeIcon
                      icon="fa-solid fa-arrow-up-right-from-square"
                      style={{ color: "#0c2695" }}
                      className="hover:cursor-pointer  mt-1 mr-2"
                    />
                    <a
                      href={activity.pdfLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {activity.year}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </>
  );
}
