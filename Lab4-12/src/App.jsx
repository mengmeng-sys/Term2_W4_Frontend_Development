import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Header (){
  return (
    <div className='bg-amber-100 border-2 border-amber-200 rounded-2xl flex justify-center items-center h-40'>
       <p className='text-orange-400 text-5xl font-bold'>WELCOME TO THIS COURSE</p>
    </div>
       
    
  )
}
function App() {

  return (
    <>
      <div className="w-full  flex flex-col gap-10 h-screen ">
        <Header/>
      </div>
      
    </>
  )
}

export default App
