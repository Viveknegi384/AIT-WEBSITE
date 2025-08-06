import { Heading } from "../../../components/Defaults"
import HeadingBulletLinks from "../../../components/HeadingWithBulletedLinks/HeadingBulletLinks";

import { resourceData } from "./mandatoryData"
import { Link, useNavigate } from "react-router-dom"

export default function Resources(){

    const navigate = useNavigate();
    return<>
    <div>
    <Heading text={"Resources"}/>
    <HeadingBulletLinks items={resourceData} />
    <h2 className='text-sub_heading text-h2 font-bold mb-2 mt-4'>Forms for Downloading</h2>
    <li className="mx-5 my-2"><Link to="/MandatoryForms/StudentForms">(Click Here)</Link></li>
    </div>
    </>
}
