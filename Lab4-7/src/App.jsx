import { useState } from 'react'
import './App.css'
function ProfileIcon({name}){
  return(
    <div>
       <h1>Hello My name is {name}</h1>
    </div>
  );
}
function Header({name}){
  return (
    <header>
      <ProfileIcon name = {name}/>
    </header>
  )
}
function App() {
const user = "Jonh Doe";

  return (
    <>
    <div>
       <Header name={user}/>
    </div>
      
    </>
  )
}

export default App
