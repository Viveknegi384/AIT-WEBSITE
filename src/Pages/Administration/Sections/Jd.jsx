import HeadingPara from "../../../components/HeadingPara/HeadingPara";
import { aboutjd } from "../../../data/Admin/JdCorner";

import { jd_desk } from "../../../assets/Images/AboutUsImages";
import { fetchEmail } from "../../../services/operations/emailProxyAPI";
export default function Jd() {
  const emailLink = {
    label: "Mail to Joint Director",
    key: "jd",
  };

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
        Joint Director’s Corner
      </h1>
      <div className="text-base text-justify">
        <div className="flex gap-4  flex-wrap justify-center lg:justify-normal">
          <div className=" w-32 h-32 rounded-[50%] relative overflow-hidden ">
            <img
              src={jd_desk}
              alt=""
              className="w-24 top-[20px] right-[7px] absolute scale-[3.8]"
            />
          </div>
          <div>
            <p className="text-2xl font-semibold mt-[5%]">
              Col MK Prasad (Retd)
            </p>
            <p className="text-heading text-sm font-medium py-1">
              BE (Civil), ME (Str), PGDPM & HR, DBA (IIMA), DBC(CDAC) Jt
              Director, AIT
            </p>

            <p className="text-gray_color text-sm font-medium py-1">
              Email:{" "}
              <span className="text-sub_heading text-sm font-medium">
                <button onClick={() => handleEmailClick(emailLink.key)}>
                  {emailLink.label}
                </button>
              </span>
            </p>
          </div>
        </div>
        <HeadingPara items={aboutjd}></HeadingPara>
      </div>
    </div>
  );
}
