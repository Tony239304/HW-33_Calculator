import {useState} from "react";
import ColorSquare from "./ColorSquare";

const colors = ['red', 'green', 'yellow', 'blue'];

function ColorBlock() {
    const [selectedColor, setSelectedColor] = useState<string | null>(null);

    const handleClick = (color: string) => {
        setSelectedColor(prev => (prev === color ? null : color));
    };

    return (
        <div className="color-block" style={{backgroundColor: selectedColor || 'white'}}>
            {colors.map(color => (
                <ColorSquare
                    key={color}
                    color={color}
                    isActive={color === selectedColor}
                    onClick={() => handleClick(color)}
                />
            ))}
        </div>)
}

export default ColorBlock;