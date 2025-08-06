import PhotoHeader from "../../../components/Header/PhotoHeader";
import TopPhoto from "../../../components/DepartData/topphoto";
import InternalNav from "../../../components/Navbar/internalNav";
import { Gp_IT } from "../../../assets/Images/Department_pic/ITImages";
import { OverView,navItems } from "./Elements/fomsData";
import { Outlet } from "react-router-dom";

export default function MandatoryForms() {
  return (
    <div>

<TopPhoto
        title="Mandatory"
        description={
          "AIT offering high-quality technical education and fostering innovation and excellence in its students."
        }
      />
      <PhotoHeader title="Mandatory" items={OverView} image={Gp_IT} />
      <div className="flex  gap-8 mt-24 mx-auto lg:mx-36 text-justify">
        <InternalNav navItems={navItems}/>
        <div className="w-full">
          <Outlet/>
        </div>
      </div>
    </div>
  )
}
