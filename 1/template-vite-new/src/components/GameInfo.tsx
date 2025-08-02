import React from "react";

interface GameInfoProps {
    round: number;
    lastMove: string
    winner: string | null;
}

const GameInfo: React.FC<GameInfoProps> = ({round, lastMove, winner}) => (
    <div>
        <h1>Drunk Game</h1>
        <p>Round: {round}</p>
        <p>{lastMove}</p>
        {winner && <h2 style={{color: "green"}}>WInner: {winner}</h2>}
    </div>
);

export default GameInfo;