// App.module.tsx
import { useState } from "react";
type a = number
// import Child from "./Child";
function App() {
    const [count, setCount] = useState<a>(0);
    return (
        <div className="App">
            <button
                // type="primary"
                onClick={() => setCount(count => count + 1)}>
                count is {count}
            </button>
        </div>
    );
}

export default App
