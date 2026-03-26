import React from "react";
import logoImg from "../assets/logo.png";
import currency from "../assets/Currency.png";

const Navbar = ({ totaCoin }) => {
  return (
    <div className="flex items-center justify-between px-1 mt-10 ">
      <div className="logo">
        <img src={logoImg} alt="" />
      </div>
      <div className="all-btns flex items-center gap-20 ">
        <ul className="flex items-center gap-12">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Service</a>
          </li>
        </ul>
        <div className="coin flex items-center gap-2 border-2 px-4 py-2 border-[#13131321] rounded-xl">
          <span className="text-[#131313] text-base font-semibold">
            <span>{totaCoin}</span> Coin
          </span>
          <img src={currency} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
