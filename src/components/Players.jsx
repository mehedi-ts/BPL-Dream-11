import React, { useState } from "react";
import Available from "./Available";
import Selected from "./Selected";
import { toast } from "react-toastify";
const playersPromis = fetch("/public/data.json").then((res) => {
  return res.json();
});

const Players = ({ setTotalCoin, totaCoin }) => {
  const [choose, setChoose] = useState([]);
  const [btnActive, setBtnActive] = useState("available");
  const handleChose = (players) => {
    if (players.price > totaCoin) {
      toast.warn("Not enough coins to buy this player!");
      return;
    }
    setTotalCoin(totaCoin - players.price);

    setChoose([...choose, players]);
    toast.success("Player added successfully!");
  };
  console.log(choose);
  return (
    <div className=" mt-22 w-full ">
      <div className="title-bar flex items-center justify-between  ">
        <h2 className="text-[24px] font-bold text-[#131313]">
          {btnActive === "available" ? "Available Players" : "Selected Players"}
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setBtnActive("available")}
            className={`btn ${btnActive === "available" ? "bg-[#E7FE29]" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setBtnActive("selected")}
            className={`btn ${btnActive === "selected" ? "bg-[#E7FE29]" : ""}`}
          >
            Selected ({choose.length})
          </button>
        </div>
      </div>
      {btnActive === "available" ? (
        <Available
          playersPromis={playersPromis}
          handleChose={handleChose}
          choose={choose}
        ></Available>
      ) : (
        <Selected choose={choose} setChoose={setChoose}></Selected>
      )}
    </div>
  );
};

export default Players;
