import { Heading } from "../../../components/Defaults"
import HeadingWithBulletedLinks from "../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks"
import { StudentRelatedInfo } from "./mandatoryData"



export default function StudentRelated(){

    return<>
    <div>
    <Heading text={"Student Related"}/>
    <HeadingWithBulletedLinks items={StudentRelatedInfo} />
    </div>
    </>
}
