import { useEffect, useState } from "react";

export const Try = () => {
  const [state, setState] = useState(null);
  const [count, setCount] = useState(1);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`https://swapi.dev/api/people/${count}`);
        const data = await response.json();
        console.log(data);

        setState(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, [count]);

  return (
    <div>
      <pre>{state ? state.name : ""}</pre>
      <p>{state ? JSON.stringify(state, null, 2) : ""}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>addddd</button>
    </div>
  );
};
