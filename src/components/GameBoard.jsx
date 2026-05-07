//formojme nje tabele boshe 3x3 per te perfaqesuar bordin e lojes. Kjo ben GameBoard nje komponent te thjeshte qe mund te perdoret si baze per te krijuar funksionalitetin e lojes ne te ardhmen.
// import { useState } from "react";

export default function GameBoard({ onSelectSquare, board }) {

    //perdorim use state per updejtuar vazhdimisht gjendjen e bordit te lojes. Kjo ben GameBoard nje komponent te interaktiv qe mund te ndryshoje gjendjen e tij ne baze te veprimeve te lojtareve.
//     const [gameBoard, setGameBoard] = useState(initialGameBoard);
// //ne funksionin meposhte ne kemi bere nje kopje te bordit te lojes dhe kemi updejtua vleren e nje qelize specifike ne kete kopje. Kjo ben GameBoard nje komponent te mire per te menaxhuar gjendjen e tij dhe per te siguruar qe ndryshimet ne bordin e lojes te behen ne menyre te kontrolluar dhe te parashikueshme.
//     function handleSelectSquere(rowIndex, colIndex) {
//         setGameBoard((prevGameBoard) => {
//             const updatedBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
//             updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
//             return updatedBoard;
//         });
//         onSelectSquare();
//     }

    return <ol id="game-board">
        {board.map((row, rowIndex) => <li key={rowIndex}>
            <ol>
                {row.map((playerSimbol, colIndex) => <li key={colIndex}>
          {/* //disabled e perdorim per te bere butonin jo te klikuehem ne momentin qe eshte klikuar nje here */}
                    <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSimbol !== null}>
                        {playerSimbol}
                    </button>
                </li>)}
            </ol>
        </li>)}
    </ol>
}
