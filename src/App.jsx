import { useState } from "react";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";
import { WINNING_COMBINATIONS } from "./winning-combinations";


const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
];


function deriveAvtivePlayer(gameTurns) {
  let currentPlayer = "X";

  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O";
  }

  return currentPlayer;
}

function App() {

  const [players, setPlayers] = useState({
    "X": "Player 1",
    "O": "Player 2",
  });

  const [gameTurns, setGameTurns] = useState([]);

  // const [activePlayer, setActivePlayer] = useState("X");
//me kete funksion ne kemi krijuar nje mekanizem per te ndryshuar lojtaren aktive pas cdo levizje. Kjo ben App nje komponent te interaktiv qe mund te ndryshoje gjendjen e tij ne baze te veprimeve te lojtareve dhe per te siguruar qe loja te vazhdoje ne menyre te rregullt dhe te parashikueshme.\

  const activePlayer = deriveAvtivePlayer(gameTurns);
// ne kete menyre me ...initialGameBoard.map(array => [...array]) kemi krijuar nje kopje te thelle te bordit te lojes. Kjo ben App nje komponent te mire per te menaxhuar gjendjen e tij dhe per te siguruar qe ndryshimet ne bordin e lojes te behen ne menyre te kontrolluar dhe te parashikueshme. Ne kete menyre, ne mund te updejtua vlerat e bordit te lojes ne baze te levizjeve te lojtareve pa ndikuar direkt ne initialGameBoard, duke siguruar keshtu integritetin e gjendjes se aplikacionit.
    let gameBoard = [...initialGameBoard.map(array => [...array])];
 
    for (const turn of gameTurns) {
        const { square, player } = turn;
        const { row, col } = square;

        gameBoard[row][col] = player;
    }

    let winner;


for (const combination of WINNING_COMBINATIONS) {
  const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
  const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
  const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

  if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
    winner = players[firstSquareSymbol];
}
}

const hasDrow = gameTurns.length === 9 && !winner;


  function handleSelectSquare(rowIndex, colIndex) {
    // setActivePlayer((curActivePlayer) => curActivePlayer === "X" ? "O" : "X");
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveAvtivePlayer(prevTurns);

      const updatedTurns = [
        {square: { row: rowIndex, col: colIndex }, player: currentPlayer},
         ...prevTurns,
        ];

        return updatedTurns;
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {

    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]: newName,
      }
    })
  }

  return (
  <main>
    <div id = "game-container">
      <ol id="players" className="highlight-player">
        {/* japim propsat per te krijuar lojtare te ndryshme me emra dhe simbole te ndryshme. Kjo ben Player nje komponent te riperdorshem qe mund te perdoret per te krijuar lojtare te ndryshme me emra dhe simbole te ndryshme. */}
       <Player initialName ="Player 1" symbol="X" isActive={activePlayer === "X"}
       onChange={handlePlayerNameChange}
       />
       <Player initialName ="Player 2" symbol="O" isActive={activePlayer === "O"} 
       onChange={handlePlayerNameChange} />
      </ol>
      {(winner || hasDrow)&& <GameOver winner={winner} onRestart={handleRestart} />}
      <GameBoard 
      onSelectSquare={handleSelectSquare}
      board={gameBoard} />
    </div>
    <Log turns={gameTurns} />
  </main>
  );
}

export default App