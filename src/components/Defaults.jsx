import ThreeColumnTable from "./Tables/ThreeColumnTable";
import FourColTable from "./Tables/FourColTable";
import PlacementTable from "./Tables/PlacementTable";
import Norbot from "./Button/Norbot";
import MultiplePdfCard from "./Cards/MultiplePdfCard";
import BulletCard from "./Cards/BulletCard";
import BlankCard from "./Cards/BlankCard";
import MultiLinkCard from "./Cards/MultiLinkCard";

export const Heading = ({ text }) => {
  return (
    <h1 className="text-heading font-bold text-[1.4rem] md:text-h2 lg:text-h1 mb-7 sm:text-left text-center">
      {text}
    </h1>
  );
};

export const Description = ({ text }) => {
  return <div className="text-gray_color text-h3 font-medium m-3">{text}</div>;
};

export const SubHeading = ({ text, black }) => {
  return (
    <h2
      className={`${
        black ? "black" : "cblue-50"
      } font-semibold text-h2 mb-4 mt-4`}
    >
      {text}
    </h2>
  );
};

export const Paragraph = ({ list, bold }) => {
  return (
    <>
      {list.map((item, key) => (
        <p
          key={key}
          className={`my-4 font-medium text-justify ${
            bold ? "font-extrabold" : ""
          }`}
        >
          {item}
        </p>
      ))}
    </>
  );
};

export const Bullets = ({ list, bold }) => {
  return (
    <ul className="list-disc ml-4">
      {list.map((item, key) => (
        <li
          key={key}
          className={`font-medium text-justify ${bold ? "font-extrabold" : ""}`}
        >
          {item}
        </li>
      ))}
      <br />
    </ul>
  );
};

export const Table = {
  three: ThreeColumnTable,
  four: FourColTable,
  placement: PlacementTable,
};
export const Button = Norbot;
export const Card = {
  pdf: MultiplePdfCard,
  bullet: BulletCard,
  blank: BlankCard,
  link: MultiLinkCard,
};
