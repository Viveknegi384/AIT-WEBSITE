import { Heading } from "../../../components/Defaults"
import { MandatInfoPdf } from "./mandatoryData"
import HeadingBulletList from "../../../components/HeadingWithBulletedLinks/HeadingWithBulletedLinks"
import { useNavigate } from "react-router-dom"
import HeadingBulletLinks from "../../../components/HeadingWithBulletedLinks/HeadingBulletLinks";


export default function MandatoryInfo(){


    const navigate = useNavigate();

    return<>
    <div>
    <Heading text={"Mandatory Information"}/>
     <HeadingBulletLinks items={MandatInfoPdf}/>
    </div>
    <div className="my-4">
    <ul className="list-disc">
        <li className="font-bold  my-2" onClick={()=>{navigate('/Extension')}}>AICTE Ext of Approval Reports from 1994 to 2023</li>
        <li className="font-bold cursor-pointer my-2" onClick={()=>{navigate('/NAAC/iqac')}}>AQAR of IQAC - Minutes of IQAC and NAAC Reports</li>
        <li className=" my-2"><a href="">AIT Five Year Growth Plan 2015-20</a></li>
        <li className=" my-2"><a href="">AIT Growth Plan 2013-2023 (updated on Aug 2014)</a></li>
        <li className=" my-2"><a href="">AIT Perspective Plan:2011-20</a></li>
    </ul>
    </div>
    </>
}
