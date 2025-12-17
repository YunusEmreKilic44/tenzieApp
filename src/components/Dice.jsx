import React from "react";

const Dice = ({ dice, holdDice }) => {
  const styles = {
    backgroundColor: dice.isHeld ? "#59E391" : "white",
  };

  return (
    <button onClick={holdDice} style={styles}>
      {dice.value}
    </button>
  );
};

export default Dice;
