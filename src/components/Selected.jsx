import React from "react";
import SelectedCard from "./SelectedCard";

const Selected = ({ choose, setChoose }) => {
  const deleteHandle = (id) => {
    const newChose = choose.filter((cho) => cho.id !== id);
    setChoose(newChose);
  };
  return (
    <div className="grid grid-cols-1 gap-3 mt-16">
      {choose.map((player) => (
        <SelectedCard
          player={player}
          deleteHandle={deleteHandle}
        ></SelectedCard>
      ))}
    </div>
  );
};

export default Selected;
