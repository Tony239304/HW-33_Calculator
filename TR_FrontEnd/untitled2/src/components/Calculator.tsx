import {useAppDispatch, useAppSelector} from "../redux/hooks";
import {
    setValue,
    setOperator,
    calculate,
    clear,
} from "../redux/calculatorActions";

const Calculator = () => {
    const dispatch = useAppDispatch();
    const display = useAppSelector((state) => state.calculator.currentValue);

    const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"];

    return (
        <div style={{textAlign: "center", maxWidth: "300px", margin: "0 auto"}}>
            <h2>Calculator</h2>
            <div style={{fontSize: "2rem", marginBottom: "10px"}}>{display}</div>

            <div style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px"}}>
                {buttons.map((btn) => (
                    <button
                        key={btn}
                        onClick={() => {
                            if (btn === "=") dispatch(calculate());
                            else if (["+", "-", "*", "/"].includes(btn))
                                dispatch(setOperator(btn));
                            else dispatch(setValue(btn));
                        }}
                    >
                        {btn}
                    </button>
                ))}
                <button
                    style={{gridColumn: "span 4"}}
                    onClick={() => dispatch(clear())}
                >
                    C
                </button>
            </div>
        </div>
    );
};

export default Calculator;