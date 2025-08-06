import PropTypes from "prop-types";
import { aitmain } from "../../../public/files/home/index";
import getFilePath from "../../utils/getFilePath";

function TopPhoto(props) {
  return (
    <div className="pt-28">
      <div
        className="w-full h-[27rem] bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${getFilePath(aitmain)})`,
        }}
      >
        <div className="mx-3 sm:mx-8 ms:mx-14 lg:mx-36  my-16 absolute">
          <div className="sm:text-xl md:text-2xl lg:text-3xl  font-bold bg-[#0c2595d0] text-white w-fit p-6 rounded-3xl">
            {props.title}
          </div>
        </div>
      </div>
    </div>
  );
}

TopPhoto.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
export default TopPhoto;
