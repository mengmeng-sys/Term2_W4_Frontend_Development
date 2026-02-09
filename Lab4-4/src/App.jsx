import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [list, setList] = useState([]);
const [input, setInput] = useState("");
const handleAdd = () =>{
  if(input.trim()==="")return;
  setList([...list,input])
  setInput("")   
}

  return (
    <>
    <input type="text" value={input} onChange={(ev)=>setInput(ev.target.value)}/>
    <button onClick={handleAdd}>Add Item</button>;
    {list.map((task)=><li>{task}</li>)}
    
    </>
  )
}

export default App
