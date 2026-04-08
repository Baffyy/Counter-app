import { useState } from 'react'
import './App.css'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

function App() {
  const [count, setCount] = useState(0);

  function positiveClick() {
    setCount(count + 1);
  };

  function negativeClick() {
    setCount(
      count > 0 ? count - 1 : 0 
    )
  }

  return (<div className="main-container">
    <h1>{count}</h1>

    <div className="btn">
    <button className="btn-p" onClick={positiveClick}><AddIcon /></button>
    <button  className="btn-n" onClick={negativeClick}><RemoveIcon /></button>
    </div>
  </div>)
}

export default App;
