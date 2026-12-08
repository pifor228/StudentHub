import { useState } from "react"

type CounterProps = {
    step: number;
    title: string;
};

function Counter({step, title}: CounterProps) {
  const [count, setCount] = useState<number>(50);

  function increase(){
    setCount(count + step);
  };

  function decrease() {
    if (count > 0){
        setCount(count - step)
    };
  }

  function reset(){
    setCount(50);
  }

  return (
    <div className="cart">
        <h3>{title}</h3>

        <h2 style={{color: count > 10 ? "green" : "black"}}>
            {count}
        </h2>

        <button onClick={increase}>+{step}</button>
        <button onClick={decrease}>-{step}</button>
        <button onClick={reset}>Сброс</button>
    </div>
  );
}

export default Counter