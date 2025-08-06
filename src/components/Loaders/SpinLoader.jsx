import React from "react";
import { TailSpin } from "react-loader-spinner";
function SpinLoader() {
  return (
    <div className="flex justify-center items-center">
      <TailSpin
        visible={true}
        height="150"
        width="80"
        color="#0c2695"
        ariaLabel="tail-spin-loading"
        radius="1"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
}

export default SpinLoader;
