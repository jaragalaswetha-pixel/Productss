
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const akanksha = () => {
    setCount(count + 1);
  };

  const akankshaaa = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "10px" }}>
      <button className="btn btn-danger" onClick={akankshaaa}>
        Decrement
      </button>

      <h1 style={{color:`${count>=0?count==0?'black':'green':'red'}`}}>
        {count}
      </h1>

      <button className="btn btn-success" onClick={akanksha}>
        Increment
      </button>
    </div>
  );
}

export default Counter;