import React from "react";
import type {Card} from "../types";

interface PlayerDeckProps {
    name: string;
    cards: Card[];
}


const PlayerDeck: React.FC<PlayerDeckProps> = ({name, cards}) => {
    const topCard = cards[0];

    return (
        <div>
            <h2>{name}</h2>
            <p>Card: {cards.length}</p>
            {topCard ? (
                <img src={`/cards/${topCard.code}.svg`} alt={topCard.code} width={80}/>
            ) : (
                <p>
                    No Cards
                </p>
            )}
        </div>
    )
}

export default PlayerDeck;