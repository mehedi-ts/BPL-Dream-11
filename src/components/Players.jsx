import React, { useState } from "react";
import Available from "./Available";
import Selected from "./Selected";

const Players = () => {
  const [btnActive, setBtnActive] = useState("available");
  return (
    <div className=" mt-22 w-full ">
      <div className="title-bar flex items-center justify-between border ">
        <h2 className="text-[24px] font-bold text-[#131313]">
          Available Players
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setBtnActive("available")}
            className="btn btn-accent"
          >
            Available
          </button>
          <button onClick={() => setBtnActive("selected")} className="btn ">
            Selected (0)
          </button>
        </div>
      </div>
      {btnActive === "available" ? (
        <Available></Available>
      ) : (
        <Selected></Selected>
      )}
    </div>
  );
};

export default Players;
