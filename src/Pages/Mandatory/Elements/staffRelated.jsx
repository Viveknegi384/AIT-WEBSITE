import { Heading } from "../../../components/Defaults"
import HeadingBulletList from "../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks"
import { StaffRelatedInfo } from "./mandatoryData"
export default function StaffRelated(){

    return<>
    <div>
    <Heading text={"Staff Related"}/>
    <HeadingBulletList items={StaffRelatedInfo}/>
    </div>
    </>
}
