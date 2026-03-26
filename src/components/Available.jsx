import React, { use } from "react";
import PlayerCard from "./PlayerCard";

const Available = ({ playersPromis, handleChose, choose }) => {
  const PlayersData = use(playersPromis);

  return (
    <div className=" grid grid-cols-3 mt-8 place-items-center py-1 gap-4">
      {PlayersData.map((player) => (
        <PlayerCard
          player={player}
          key={player.id}
          handleChose={handleChose}
          choose={choose}
        ></PlayerCard>
      ))}
    </div>
  );
};

export default Available;
