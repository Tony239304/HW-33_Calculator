import type {Card} from "../types";

export const createDeck = (): Card[] => {
    const suits: Card["suit"][] = ["H", "D", "S", "C"];
    const values = Array.from({length: 13}, (_, i) => i + 2)

    const deck: Card[] = [];

    for (const suit of suits) {
        for (const value of values) {
            const face =
                value <= 10 ? String(value) :
                    value === 11 ? "J" :
                        value === 12 ? "Q" :
                            value === 13 ? "K" : "A";
            deck.push({value, suit, code: `${face}${face}`});
        }
    }
    return shuffle(deck);

};

const shuffle = (deck: Card[]): Card[] => {
    const copied = [...deck];
    for (let i = copied.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random()) * (i + 1);
        [copied[i], copied[j]] = [copied[j], copied[i]];
    }
    return copied;
}

