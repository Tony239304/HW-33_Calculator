import React, {useEffect, useState} from "react";
import type {Card} from "./types";
import {createDeck} from "./utils/deck";
import PlayerDeck from "./components/PlayerDeck";
import GameInfo from "./components/GameInfo";
import ControlPanel from "./components/ControlPanel";


const DrunkGame: React.FC = () => {
    const [playerOneDeck, setPlayerOneDeck] = useState<Card[]>([]);
    const [playerTwoDeck, setPlayerTwoDeck] = useState<Card[]>([]);
    const [winner, setWinner] = useState<string | null>(null);
    const [round, setRound] = useState<number>(0);
    const [lastMove, setLastMove] = useState<string>("");

    const initGame = () => {
        const fullDeck = createDeck();
        setPlayerOneDeck(fullDeck.slice(0, 26));
        setPlayerTwoDeck(fullDeck.slice(26));
        setWinner(null);
        setRound(0);
        setLastMove("");
    }
    useEffect(() => {
        initGame()
    }, []);

    const nextRound = () => {
        if (winner || playerOneDeck.length === 0 || playerTwoDeck.length === 0) {
            if (playerOneDeck.length === 0) setWinner("Player 2");
            if (playerTwoDeck.length === 0) setWinner("Player 1");
            return;
        }
        const p1 = playerOneDeck[0];
        const p2 = playerTwoDeck[0];
        const rest1 = playerOneDeck.slice(1);
        const rest2 = playerTwoDeck.slice(1);

        if (p1.value > p2.value) {
            setPlayerOneDeck([...rest1, p1, p2]);
            setPlayerTwoDeck(rest2);
            setLastMove(`Player 1: ${p1.code} > ${p2.value}`);
        } else if (p2.value > p1.value) {
            setPlayerTwoDeck([...rest2, p2, p1]);
            setPlayerOneDeck(rest1);
            setLastMove(`Player 2: ${p2.code} > ${p2.code}`);
        } else {
            setPlayerOneDeck(rest1);
            setPlayerTwoDeck(rest2);
            setLastMove(`Draw:  ${p1.code} > ${p2.value}`);
        }
        setRound((r) => r + 1);
    };
    return (
        <div style={{textAlign: 'center', padding: 20}}>
            <GameInfo round={round} lastMove={lastMove} winner={winner}/>
            <div style={{display: 'flex', justifyContent: 'center', gap: 50}}>
                <PlayerDeck name="Player 1" cards={playerOneDeck}/>
                <PlayerDeck name="Player 2" cards={playerTwoDeck}/>
            </div>
            <ControlPanel onNext={nextRound} onReset={initGame} disabled={!!winner}/>

        </div>
    );
};

export default DrunkGame;




