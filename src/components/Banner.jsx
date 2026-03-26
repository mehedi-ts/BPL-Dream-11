import React from "react";
import bgImg from "../assets/bg-shadow.png";
import bannerImg from "../assets/banner-main.png";

const Banner = () => {
  return (
    <div
      className="bg-[#131313] mt-6 w-full h-135 rounded-3xl bg-cover bg-center flex items-center justify-center "
      style={{ backgroundImage: `url('${bgImg}')` }}
    >
      <div className="main  w-fit text-center flex flex-col gap-6 items-center">
        <div className="img">
          <img src={bannerImg} alt="" />
        </div>
        <div className="banner-con">
          <h1 className="text-white text-[40px] font-bold mb-4">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>
          <p className="text-[#ffffffb1] font-medium text-2xl">
            Beyond Boundaries Beyond Limits
          </p>
          <button className="btn border-none bg-[#E7FE29] mt-6">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
