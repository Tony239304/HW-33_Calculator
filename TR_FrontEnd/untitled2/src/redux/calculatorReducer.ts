import type {AnyAction} from "redux";

export interface CalculatorState {
    currentValue: string;
    previousValue: string | null;
    operator: string | null;
    waitingForSecondOperand: boolean;
}

const initialState: CalculatorState = {
    currentValue: "",
    previousValue: null,
    operator: null,
    waitingForSecondOperand: false,
};

export const calculatorReducer = (
    state = initialState,
    action: AnyAction
): CalculatorState => {
    switch (action.type) {
        case "SET_VALUE":
            if (state.waitingForSecondOperand) {
                return {
                    ...state,
                    currentValue: action.payload,
                    waitingForSecondOperand: false,
                };
            }


            return {
                ...state,
                currentValue:
                    state.currentValue === "0"
                        ? action.payload
                        : state.currentValue + action.payload,
            };

        case "SET_OPERATOR":
            if (state.operator && !state.waitingForSecondOperand) {
                const prev = parseFloat(state.previousValue || state.currentValue);
                const current = parseFloat(state.currentValue);

                let result = 0;
                switch (state.operator) {
                    case "+":
                        result = prev + current;
                        break;
                    case "-":
                        result = prev - current;
                        break;
                    case "*":
                        result = prev * current;
                        break;
                    case "/":
                        result = current === 0 ? NaN : prev / current;
                        break;
                    default:
                        result = current;
                }

                return {
                    ...state,
                    previousValue: String(result),
                    currentValue: String(result),
                    operator: action.payload,
                    waitingForSecondOperand: true,
                };
            }


            return {
                ...state,
                previousValue: state.currentValue,
                operator: action.payload,
                waitingForSecondOperand: true,
            };

        case "CALCULATE":
            { if (state.operator === null || state.previousValue === null) return state;

            const prev = parseFloat(state.previousValue);
            const current = parseFloat(state.currentValue);
            let result = 0;

            switch (state.operator) {
                case "+":
                    result = prev + current;
                    break;
                case "-":
                    result = prev - current;
                    break;
                case "*":
                    result = prev * current;
                    break;
                case "/":
                    result = current === 0 ? NaN : prev / current;
                    break;
                default:
                    result = current;
            }

            return {
                currentValue: String(result),
                previousValue: null,
                operator: null,
                waitingForSecondOperand: false,
            }; }

        case "CLEAR":
            return initialState;

        default:
            return state;
    }
};