export const setValue = (value: string) => ({
    type: "SET_VALUE",
    payload: value,
});

export const setOperator = (op: string) => ({
    type: "SET_OPERATOR",
    payload: op,
});

export const calculate = () => ({ type: "CALCULATE" });

export const clear = () => ({ type: "CLEAR" });