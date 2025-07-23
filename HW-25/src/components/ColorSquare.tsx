type ColorSquareProps = {
    color: string;
    isActive: boolean;
    onClick: () => void;
};

function ColorSquare({color, isActive, onClick}: ColorSquareProps) {
    return (
        <div
            className={`color-square${isActive ? ' active' : ''}`}
            style={{backgroundColor: color}}
            onClick={onClick}
        ></div>
    );
}

export default ColorSquare;