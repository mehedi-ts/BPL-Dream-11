import { UserRound } from "lucide-react";
import React from "react";

const PlayerCard = ({ player, handleChose, choose }) => {
  const isIncluded = choose.includes(player);

  return (
    <div className="card bg-base-100 w-96 shadow-sm border border-white/20">
      <figure className="h-59">
        <img className="w-full h-full" src={player.image} />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-[20px] font-semibold text-[#131313] flex items-center">
          <span>
            <UserRound></UserRound>
          </span>
          <p>{player.name}</p>
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p>{player.country}</p>
          </div>
          <div className=" px-4 py-1 rounded-sm bg-[#13131318]">
            <p className="text-sm font-semibold text-[#131313]">
              {player.role}
            </p>
          </div>
        </div>
        <div className="divider my-1"></div>
        <div className="flex items-center justify-between text-base font-semibold text-[#131313]">
          <div>
            <p>Rating</p>
          </div>
          <div>
            <p>{player.rating}</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-base font-semibold text-[#131313]">
          <div>
            <p>{player.battingHand}</p>
          </div>
          <div>
            <p>{player.bowlingHand}</p>
          </div>
        </div>
        <div className="price text-base font-semibold text-[#131313]">
          <p>Price: {player.price} $</p>
        </div>
        <div className="card-actions justify-end">
          <button
            onClick={() => handleChose(player)}
            className={isIncluded ? "btn btn-disabled" : "btn bg-white"}
          >
            Choose Player
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
