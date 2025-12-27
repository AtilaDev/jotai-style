import { useAtom } from "./jotai";
import { countStore } from "./stores/countStore";
import { nameStore } from "./stores/nameStore";

function App() {
  const [count, setCount] = useAtom(countStore);
  const [name, setName] = useAtom(nameStore);

  return (
    <>
      Hola {name}! Contador: {count}
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <input type="text" onChange={(e) => setName(e.target.value)} />
    </>
  );
}

export default App;
