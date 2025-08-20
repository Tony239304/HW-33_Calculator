import { createStore, combineReducers } from "redux";
import { calculatorReducer } from "./calculatorReducer"; // остаётся именованный импорт

const rootReducer = combineReducers({
    calculator: calculatorReducer, // <— теперь state.calculator существует
});

export const store = createStore(rootReducer);


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;