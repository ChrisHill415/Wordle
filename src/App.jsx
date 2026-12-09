import { useState } from "react";

const WORDS = ["SPEND", "PLANT", "CRANE", "GHOST", "BRICK"];

function pickWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
  const [input, setInput] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [secret, setSecret] = useState(pickWord);

  const won = guesses.includes(secret);
  const lost = guesses.length === 6 && !won;
  const gameOver = won || lost;

  function handleGuess(event) {
    event.preventDefault();

    if (gameOver) return;

    if (input.length === 5) {
      setGuesses([...guesses, input.toUpperCase()]);
      setInput("");
    }
  }

  function playAgain() {
    setGuesses([]);
    setInput("");
    setSecret(pickWord());
  }

  function getColor(letter, column) {
    if (letter === " ") return "white";
    if (secret[column] === letter) return "green";
    if (secret.includes(letter)) return "yellow";
    return "red";
  }

  return (
    <div>
      <h1>My Wordle Game</h1>

      <form onSubmit={handleGuess}>
        <input
          value={input}
          disabled={gameOver}
          onChange={(event) => setInput(event.target.value)}
          maxLength={5}
        />
        <button type="submit" disabled={gameOver}>
          Guess
        </button>
      </form>

      {Array.from({ length: 6 }, (_, row) => {
        const guess = guesses[row] ?? "     ";

        return (
          <div key={row}>
            {guess.split("").map((letter, column) => (
              <span
                key={column}
                style={{
                  display: "inline-block",
                  width: "40px",
                  height: "40px",
                  border: "1px solid gray",
                  verticalAlign: "top",
                  backgroundColor: getColor(letter, column),
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        );
      })}

      {won && <p>You've won!</p>}
      {lost && <p>You've lost! The word was {secret}.</p>}
      {gameOver && <button onClick={playAgain}>Play again</button>}
    </div>
  );
}