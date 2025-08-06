import { Heading } from "../../../components/Defaults";
import { othersData } from "./mandatoryData";
import HeadingBulletList from "../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks";
import HeadingBulletLnks from "../../../components/HeadingWithBulletedLinks/HeadingBulletLinks";
import HeadingBulletLinks from "../../../components/HeadingWithBulletedLinks/HeadingBulletLinks";

export default function Others() {
  return (
    <>
      <div>
        <Heading text={"Others"} />
        <HeadingBulletLinks items={othersData} />
      </div>
    </>
  );
}
