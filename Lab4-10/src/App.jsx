import { useState } from "react";
import './App.css';
function App(){
  const [search,setSearch]=useState("");
  const items = ["Apple","Banana","Cherry"];

  const filteredItem = items.filter(item=> item.toLowerCase().includes(search));

  return (
    <div>
      <input type="text" onChange={(e)=>setSearch(e.target.value.toLowerCase())} />
      {filteredItem.map(item =>(<li>{item}</li>))}
    </div>
  )

}
export default App;