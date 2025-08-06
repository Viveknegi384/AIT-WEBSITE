// import Heading from "../../../components/Heading/heading";
import BulletCard from "../../../components/Cards/BulletCard";
import Norbot from "../../../components/Button/Norbot";
import { subheading, GrevienceList, subheading2,committeeMembers, Col1, Col2, Col3 } from "../../../data/Admin/Grievancedata";
import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import ThreeColumnTable from "../../../components/Tables/ThreeColumnTable";
export default function Grievance() {
  return (
    <div>
      <h1 className='text-heading font-bold text-h1 mb-7 sm:text-left text-center'>
        Grievance Redressal
      </h1>
      <div>
        <HeadingPara items={subheading}></HeadingPara>
        <BulletCard items={ GrevienceList}></BulletCard>
        <HeadingPara items={subheading2}></HeadingPara>
        <ThreeColumnTable items={committeeMembers} col1={Col1} col2={Col2} col3={Col3}></ThreeColumnTable>
        <Norbot title={"Submission Link for Grievance"} link="https://forms.office.com/Pages/ResponsePage.aspx?id=--QobXSQC0qluJqJ9jLMYB2siRpFL5pDv_8Zio9w1edUQjU3SEZSOExMREdSS1BPUjU5Ukk5Q1hIWi4u" />
      </div>
    </div>
  );
}
