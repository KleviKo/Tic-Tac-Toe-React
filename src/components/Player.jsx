import { useState } from "react"

export default function Player({initialName, symbol, isActive, onChangeName}) { 
    // perdorim props per te marre emrin dhe simbolin e lojtareve nga komponenti prind dhe i shfaq ne UI. Kjo ben Player nje komponent te riperdorshem qe mund te perdoret per te krijuar lojtare te ndryshme me emra dhe simbole te ndryshme.

const [playerName, setPlayerName] = useState(initialName);

    // useState i japim vlere false by default sepse ne fillim nuk jemi duke edituar emrin e lojtareve. Kur klikohet butoni "Edit", ne ndryshojme gjendjen "isEditing" ne true dhe shfaqim nje input field per te lejuar perdoruesin te shkruaj nje emer te ri. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve.
    // shtojme nje buton "Edit" per te lejuar perdoruesit te ndryshoj emrin e lojtareve. Kur klikohet butoni, ne ndryshojme gjendjen "isEditing" ne true dhe shfaqim nje input field per te lejuar perdoruesin te shkruaj nje emer te ri. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve.
const [isEditing, setIsEditing] = useState(false);
// krijojme nje funksion qe nese klikohet butoni "Edit", ndryshojme gjendjen "isEditing" ne true dhe shfaqim nje input field per te lejuar perdoruesin te shkruaj nje emer te ri. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve.
function handleEditClick() {
//Merr vlerën aktuale të isEditing dhe ktheje në të kundërtën nëse përdor direkt setIsEditing(!isEditing) mund të marrë vlerë të vjetër kjo formë me funksion përdor vlerën më të fundit gjithmonë
    setIsEditing((editing) => !editing);

if (isEditing) {
    onChangeName(symbol, playerName);
}
}

function handleChange(event) {
    setPlayerName(event.target.value);
}
// inicjalizojme nje nje variabel "playerName" me nje span qe shfaq emrin e lojtareve. Nese gjendja "isEditing" eshte true, ndryshojme "playerName" ne nje input field per te lejuar perdoruesin te shkruaj nje emer te ri. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve.
let editablePlayerName = <span className="player-name">{playerName}</span>;
let btnCapture = "Edit";
// nese eshte duke u edituar shfaqim nje input field per te lejuar perdoruesin te shkruaj nje emer te ri. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve.
if (isEditing) {
    //me value ne input field bejme qe emri i lojtareve te mbetet ne input field edhe pasi te klikohet butoni "Edit". Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve dhe te shohin ndryshimet ne kohe reale.
    //defaultValue e vendosim ne name sepse ne fillim emri i lojtareve eshte ai qe kemi dhene ne props. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve dhe te shohin ndryshimet ne kohe reale.
editablePlayerName = <input type="text" required value={playerName} onChange={handleChange}/>
btnCapture = "Save";
}

    return(
        <li className={isActive ? "active" : undefined}>
          <span className="player">
            {editablePlayerName}
          <span className="player-symbol">{symbol}</span>
          </span>
          {/* //me kete menyre me poshte ne bejme qe butoni te ndryshoje tekstin nga "Edit" ne "Save" kur klikohet dhe te lejoje perdoruesin te editoje emrin e lojtareve. Kjo ben Player nje komponent me funksionalitet shtese qe lejon perdoruesit te personalizojne emrat e lojtareve. */}
          <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>

    )
}