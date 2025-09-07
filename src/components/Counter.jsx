import { useReducer } from "react";
import './Counter.css'; 

const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="counter-container">
      <p className="counter-display">Count: {state.count}</p>
      <div className="button-group">
        <button className="counter-button" onClick={() => dispatch({ type: 'increment' })}>+</button>
        <button className="counter-button" onClick={() => dispatch({ type: 'decrement' })}>-</button>
      </div>
    </div>
  );
};

export default Counter;
