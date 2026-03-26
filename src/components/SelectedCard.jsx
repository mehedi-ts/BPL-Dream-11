import { Trash2 } from "lucide-react";
import React from "react";

const SelectedCard = ({ player, deleteHandle }) => {
  return (
    <div className="border-2 flex items-center justify-between p-6 border-[#13131328] rounded-2xl">
      <div className=" flex items-center gap-12">
        <div className="img w-30 h-20 rounded-lg border overflow-hidden">
          <img className="w-full h-full" src={player.image} alt="" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-[#131313]">
            {player.name}
          </h1>
          <p className="text-base text-[#13131394]">{player.role}</p>
        </div>
      </div>
      <button
        onClick={() => deleteHandle(player.id)}
        className="btn rounded-3xl "
      >
        <Trash2></Trash2>
      </button>
    </div>
  );
};

export default SelectedCard;
