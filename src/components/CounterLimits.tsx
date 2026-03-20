import { useState } from "react";
import "../style.css"

function CounterLimits() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter-box text-center">
            <p>Question 1:</p>
            <h2>{count}</h2>
            <button className="btn btn-danger p-3 mx-2" onClick={() => count > 0 && setCount(count - 1)}   disabled={count === 0}     
>Decrement </button>
            <button className="btn btn-success p-3 mx-2" onClick={() => count < 10 && setCount(count + 1)}   disabled={count === 10}>Increment</button>

        </div>
   
    );
}

export default CounterLimits;