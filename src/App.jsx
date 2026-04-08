import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (<div className="main-container">
    <h1>{count}</h1>

    <div className="btn">
    <button>+</button>
    <button>-</button>
    </div>
  </div>)
}

export default App;
