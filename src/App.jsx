import { useEffect, useRef, useState } from "react";
import "./App.css";
import Dice from "./components/Dice";

const generateAllDices = () => {
  return new Array(10).fill(0).map(() => ({
    id: crypto.randomUUID(),
    value: Math.ceil(Math.random() * 6),
    isHeld: false,
  }));
};

function App() {
  const [dices, setDices] = useState(() => generateAllDices());
  const newGameRef = useRef(null);
  const gameWon =
    dices.every((dice) => dice.isHeld) &&
    dices.every((dice) => dice.value === dices[0].value);

  useEffect(() => {
    if (gameWon) {
      newGameRef.current.focus();
    }
  }, [gameWon]);

  const rollDices = () => {
    if (!gameWon) {
      const newRolledDices = dices.map((dice) =>
        !dice.isHeld ? { ...dice, value: Math.ceil(Math.random() * 6) } : dice
      );
      setDices(newRolledDices);
    } else {
      setDices(generateAllDices());
    }
  };

  const holdDice = (id) => {
    const newUpdatedDices = dices.map((dice) =>
      dice.id === id ? { ...dice, isHeld: !dice.isHeld } : dice
    );
    setDices(newUpdatedDices);
  };

  const diceElements = dices.map((dice) => (
    <Dice key={dice.id} dice={dice} holdDice={() => holdDice(dice.id)} />
  ));

  return (
    <main>
      <h1>Tenzies</h1>
      <p>
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>

      <div className="dice-container">{diceElements}</div>
      <button ref={newGameRef} onClick={rollDices} className="roll-dice">
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
